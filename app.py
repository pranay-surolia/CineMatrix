"""
CINEMATRIX backend  (Flask + SQLite)
====================================

What this does
--------------
* Serves your website files (index.html, style.css, script.js) - unchanged.
* Lets people sign up and log in.
* Gives every user their OWN watchlist, ratings and reviews, saved in a
  database file (cinematrix.db) that is created automatically.

How to run
----------
1. Put this file in the SAME folder as index.html, style.css and script.js.
2. Install Flask once:        pip install flask
3. Start the server:          python app.py
4. Open in your browser:      http://127.0.0.1:5000

Notes
-----
* No HTTPS is used (as requested). Fine for a college demo on your own PC.
* Passwords are never stored as plain text - only a secure hash.
* "Who is logged in" is remembered with a signed, HttpOnly session cookie.
  script.js already sends it automatically (credentials: 'include').
"""

import os
import re
import secrets
import sqlite3
import json
from datetime import datetime, timedelta, timezone
from functools import wraps

from flask import Flask, g, jsonify, request, send_from_directory, session
from werkzeug.security import check_password_hash, generate_password_hash

# --------------------------------------------------------------------------
# Setup
# --------------------------------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "cinematrix.db")
KEY_PATH = os.path.join(BASE_DIR, "secret.key")

# Folder that holds your downloaded posters (next to app.py).
POSTERS_DIR = os.path.join(BASE_DIR, "posters")

# Only these files can be downloaded from the website. This stops people
# from downloading app.py, the database or the secret key.
PUBLIC_FILES = {"index.html", "style.css", "script.js"}

USERNAME_RE = re.compile(r"^[A-Za-z0-9_.-]{3,30}$")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def load_secret_key():
    """Create a random secret key once and reuse it, so users stay logged
    in even after you restart the server."""
    if os.path.exists(KEY_PATH):
        with open(KEY_PATH, "r") as f:
            return f.read().strip()
    key = secrets.token_hex(32)
    with open(KEY_PATH, "w") as f:
        f.write(key)
    return key


app = Flask(__name__, static_folder=None)
app.config.update(
    SECRET_KEY=load_secret_key(),
    SESSION_COOKIE_HTTPONLY=True,      # JavaScript cannot read the cookie
    SESSION_COOKIE_SAMESITE="Lax",     # protects against cross-site requests
    SESSION_COOKIE_SECURE=False,       # must stay False because we use http
    PERMANENT_SESSION_LIFETIME=timedelta(days=7),
    SEND_FILE_MAX_AGE_DEFAULT=0,       # always send fresh files while developing
)

# --------------------------------------------------------------------------
# Database
# --------------------------------------------------------------------------

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    username      TEXT NOT NULL UNIQUE COLLATE NOCASE,
    email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    email_verified INTEGER NOT NULL DEFAULT 1,
    privacy_json  TEXT,
    created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS watchlist (
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    movie_id INTEGER NOT NULL,
    added_at TEXT NOT NULL,
    PRIMARY KEY (user_id, movie_id)
);

CREATE TABLE IF NOT EXISTS ratings (
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    movie_id INTEGER NOT NULL,
    rating   INTEGER NOT NULL,
    PRIMARY KEY (user_id, movie_id)
);

CREATE TABLE IF NOT EXISTS reviews (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    movie_id   INTEGER NOT NULL,
    rating     INTEGER NOT NULL,
    text       TEXT NOT NULL,
    spoiler    INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reports (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER,
    kind       TEXT NOT NULL,
    target_id  TEXT,
    reason     TEXT NOT NULL,
    details    TEXT NOT NULL,
    created_at TEXT NOT NUlL
);
"""


def init_db():
    db = sqlite3.connect(DB_PATH)
    db.executescript(SCHEMA)
    db.commit()
    db.close()


def get_db():
    """One database connection per request."""
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
        g.db.execute("PRAGMA foreign_keys = ON")
    return g.db


@app.teardown_appcontext
def close_db(_error):
    db = g.pop("db", None)
    if db is not None:
        db.close()


# --------------------------------------------------------------------------
# Small helpers
# --------------------------------------------------------------------------

def now_iso():
    return datetime.now(timezone.utc).isoformat()


def error(message, status):
    """script.js shows the 'message' field to the user."""
    return jsonify({"message": message}), status


def body():
    """The JSON the browser sent, or {} if there was none."""
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}


def to_int(value):
    """Turn a value into a positive whole number, or None if it isn't one."""
    try:
        number = int(value)
    except (TypeError, ValueError):
        return None
    return number if number > 0 else None


def user_json(row):
    """The user info we send to the browser (never the password hash)."""
    return {
        "id": row["id"],
        "username": row["username"],
        "email": row["email"],
        "emailVerified": bool(row["email_verified"]),
    }


def current_user():
    user_id = session.get("user_id")
    if user_id is None:
        return None
    return get_db().execute(
        "SELECT * FROM users WHERE id = ?", (user_id,)
    ).fetchone()


def login_required(view):
    """Put @login_required above a route to block people who aren't logged in."""
    @wraps(view)
    def wrapper(*args, **kwargs):
        user = current_user()
        if user is None:
            session.clear()
            return error("Please log in first.", 401)
        g.user = user
        return view(*args, **kwargs)
    return wrapper


# --------------------------------------------------------------------------
# Auth: sign up, log in, log out, who am I
# --------------------------------------------------------------------------

@app.post("/api/auth/signup")
def signup():
    data = body()
    username = str(data.get("username", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not USERNAME_RE.match(username):
        return error("Username must be 3-30 characters: letters, numbers, _ . - only.", 400)
    if not EMAIL_RE.match(email):
        return error("Please enter a valid email address.", 400)
    if len(password) < 8:
        return error("Password must be at least 8 characters.", 400)

    db = get_db()
    try:
        cursor = db.execute(
            "INSERT INTO users (username, email, password_hash, created_at) "
            "VALUES (?, ?, ?, ?)",
            (username, email, generate_password_hash(password), now_iso()),
        )
        db.commit()
    except sqlite3.IntegrityError:
        return error("That username or email is already in use.", 409)

    # No email verification: the new user is logged in straight away.
    row = db.execute("SELECT * FROM users WHERE id = ?", (cursor.lastrowid,)).fetchone()
    session.clear()
    session["user_id"] = row["id"]
    session.permanent = True
    return jsonify({"user": user_json(row)}), 201


@app.post("/api/auth/login")
def login():
    data = body()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    row = get_db().execute(
        "SELECT * FROM users WHERE email = ?", (email,)
    ).fetchone()

    # Same message for "no such email" and "wrong password" on purpose.
    if row is None or not check_password_hash(row["password_hash"], password):
        return error("Incorrect email or password.", 401)

    session.clear()
    session["user_id"] = row["id"]
    session.permanent = True
    return jsonify({"user": user_json(row)})


@app.post("/api/auth/logout")
def logout():
    session.clear()
    return jsonify({"message": "Logged out."})


@app.get("/api/auth/me")
def me():
    user = current_user()
    if user is None:
        return error("Not logged in.", 401)
    return jsonify({"user": user_json(user)})


# Forgot password is a demo stub: no email service is connected, so
# nothing is actually sent.

@app.post("/api/auth/forgot-password")
def forgot_password():
    # Always the same answer, so nobody can use this to find out which
    # emails have accounts.
    return jsonify({"message": "If an account exists for that email, a reset link has been sent."})


# --------------------------------------------------------------------------
# Profile: edit details, privacy settings, delete account
# --------------------------------------------------------------------------

@app.put("/api/users/me")
@login_required
def update_profile():
    data = body()
    db = get_db()
    user = g.user

    # Privacy settings (sent as {"privacy": {...}})
    privacy = data.get("privacy")
    if isinstance(privacy, dict):
        cleaned = {
            key: bool(privacy.get(key))
            for key in ("publicProfile", "publicWatchlist", "emailUpdates")
        }
        db.execute(
            "UPDATE users SET privacy_json = ? WHERE id = ?",
            (json.dumps(cleaned), user["id"]),
        )

    # Username / email (sent as {"username": ..., "email": ...})
    if "username" in data or "email" in data:
        username = str(data.get("username", user["username"])).strip()
        email = str(data.get("email", user["email"])).strip().lower()
        if not USERNAME_RE.match(username):
            return error("Username must be 3-30 characters: letters, numbers, _ . - only.", 400)
        if not EMAIL_RE.match(email):
            return error("Please enter a valid email address.", 400)
        try:
            db.execute(
                "UPDATE users SET username = ?, email = ? WHERE id = ?",
                (username, email, user["id"]),
            )
        except sqlite3.IntegrityError:
            return error("That username or email is already in use.", 409)

    db.commit()
    fresh = db.execute("SELECT * FROM users WHERE id = ?", (user["id"],)).fetchone()
    return jsonify({"user": user_json(fresh)})


@app.delete("/api/users/me")
@login_required
def delete_account():
    password = str(body().get("password", ""))
    if not check_password_hash(g.user["password_hash"], password):
        return error("Incorrect password.", 403)

    db = get_db()
    # Watchlist, ratings and reviews are removed automatically (ON DELETE CASCADE).
    db.execute("DELETE FROM users WHERE id = ?", (g.user["id"],))
    db.commit()
    session.clear()
    return jsonify({"message": "Account deleted."})


# --------------------------------------------------------------------------
# Watchlist (private to each user)
# --------------------------------------------------------------------------

def watchlist_ids(user_id):
    rows = get_db().execute(
        "SELECT movie_id FROM watchlist WHERE user_id = ? ORDER BY added_at",
        (user_id,),
    ).fetchall()
    return [row["movie_id"] for row in rows]


@app.get("/api/watchlist")
@login_required
def get_watchlist():
    return jsonify({"movieIds": watchlist_ids(g.user["id"])})


@app.post("/api/watchlist")
@login_required
def add_to_watchlist():
    movie_id = to_int(body().get("movieId"))
    if movie_id is None:
        return error("A valid movieId is required.", 400)
    db = get_db()
    db.execute(
        "INSERT OR IGNORE INTO watchlist (user_id, movie_id, added_at) VALUES (?, ?, ?)",
        (g.user["id"], movie_id, now_iso()),
    )
    db.commit()
    return jsonify({"movieIds": watchlist_ids(g.user["id"])})


@app.delete("/api/watchlist")
@login_required
def remove_from_watchlist():
    movie_id = to_int(body().get("movieId"))
    if movie_id is None:
        return error("A valid movieId is required.", 400)
    db = get_db()
    db.execute(
        "DELETE FROM watchlist WHERE user_id = ? AND movie_id = ?",
        (g.user["id"], movie_id),
    )
    db.commit()
    return jsonify({"movieIds": watchlist_ids(g.user["id"])})


# --------------------------------------------------------------------------
# Ratings (one rating per user per title, on a 1-10 scale)
# --------------------------------------------------------------------------

def rating_stats(movie_id):
    row = get_db().execute(
        "SELECT AVG(rating) AS avg, COUNT(*) AS n FROM ratings WHERE movie_id = ?",
        (movie_id,),
    ).fetchone()
    average = round(row["avg"], 1) if row["n"] else None
    return {"average": average, "count": row["n"]}


@app.get("/api/ratings")
def get_ratings():
    movie_id = to_int(request.args.get("movieId"))
    if movie_id is None:
        return error("A valid movieId is required.", 400)
    result = rating_stats(movie_id)

    user = current_user()
    if user is not None:
        mine = get_db().execute(
            "SELECT rating FROM ratings WHERE user_id = ? AND movie_id = ?",
            (user["id"], movie_id),
        ).fetchone()
        result["myRating"] = mine["rating"] if mine else None
    return jsonify(result)


@app.post("/api/ratings")
@login_required
def submit_rating():
    data = body()
    movie_id = to_int(data.get("movieId"))
    rating = to_int(data.get("rating"))
    if movie_id is None:
        return error("A valid movieId is required.", 400)
    if rating is None or rating > 10:
        return error("Rating must be a whole number from 1 to 10.", 400)

    db = get_db()
    # If this user already rated the title, the old rating is replaced,
    # so nobody can vote twice.
    db.execute(
        "INSERT INTO ratings (user_id, movie_id, rating) VALUES (?, ?, ?) "
        "ON CONFLICT(user_id, movie_id) DO UPDATE SET rating = excluded.rating",
        (g.user["id"], movie_id, rating),
    )
    db.commit()
    return jsonify(rating_stats(movie_id))


# --------------------------------------------------------------------------
# Reviews
# --------------------------------------------------------------------------

def review_json(row):
    return {
        "id": row["id"],
        "username": row["username"],
        "date": row["created_at"],
        "rating": row["rating"],
        "text": row["text"],
        "spoiler": bool(row["spoiler"]),
    }


REVIEW_SELECT = (
    "SELECT reviews.*, users.username AS username "
    "FROM reviews JOIN users ON users.id = reviews.user_id "
)


@app.get("/api/reviews")
def get_reviews():
    movie_id = to_int(request.args.get("movieId"))
    if movie_id is None:
        return error("A valid movieId is required.", 400)
    rows = get_db().execute(
        REVIEW_SELECT + "WHERE reviews.movie_id = ? ORDER BY reviews.id DESC",
        (movie_id,),
    ).fetchall()
    return jsonify({"reviews": [review_json(row) for row in rows]})


@app.post("/api/reviews")
@login_required
def submit_review():
    data = body()
    movie_id = to_int(data.get("movieId"))
    rating = to_int(data.get("rating"))
    text = str(data.get("text", "")).strip()

    if movie_id is None:
        return error("A valid movieId is required.", 400)
    if rating is None or rating > 5:
        return error("Choose a rating from 1 to 5.", 400)
    if len(text) < 20:
        return error("Reviews need at least 20 characters.", 400)
    if len(text) > 2000:
        return error("Reviews can be at most 2000 characters.", 400)

    db = get_db()
    cursor = db.execute(
        "INSERT INTO reviews (user_id, movie_id, rating, text, spoiler, created_at) "
        "VALUES (?, ?, ?, ?, ?, ?)",
        (g.user["id"], movie_id, rating, text, 1 if data.get("spoiler") else 0, now_iso()),
    )
    db.commit()
    row = db.execute(REVIEW_SELECT + "WHERE reviews.id = ?", (cursor.lastrowid,)).fetchone()
    return jsonify({"review": review_json(row)}), 201


@app.delete("/api/reviews")
@login_required
def delete_review():
    review_id = to_int(body().get("reviewId"))
    if review_id is None:
        return error("A valid reviewId is required.", 400)
    db = get_db()
    # The "AND user_id = ?" part means you can only delete YOUR OWN review.
    cursor = db.execute(
        "DELETE FROM reviews WHERE id = ? AND user_id = ?",
        (review_id, g.user["id"]),
    )
    db.commit()
    if cursor.rowcount == 0:
        return error("Review not found.", 404)
    return jsonify({"message": "Review deleted."})


# --------------------------------------------------------------------------
# Reports (content, review, account, site issue). Guests may report too.
# --------------------------------------------------------------------------

@app.post("/api/reports")
def submit_report():
    data = body()
    kind = str(data.get("kind", ""))
    reason = str(data.get("reason", "")).strip()
    details = str(data.get("details", "")).strip()

    if kind not in {"content", "review", "account", "issue"}:
        return error("Unknown report type.", 400)
    if not reason:
        return error("Choose a reason.", 400)
    if not details or len(details) > 1000:
        return error("Please add details (up to 1000 characters).", 400)

    user = current_user()
    db = get_db()
    db.execute(
        "INSERT INTO reports (user_id, kind, target_id, reason, details, created_at) "
        "VALUES (?, ?, ?, ?, ?, ?)",
        (
            user["id"] if user else None,
            kind,
            str(data.get("targetId", ""))[:100],
            reason[:50],
            details,
            now_iso(),
        ),
    )
    db.commit()
    return jsonify({"message": "Report received."}), 201


# --------------------------------------------------------------------------
# Serve the website files
# --------------------------------------------------------------------------

@app.get("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/posters/<path:filename>")
def poster_files(filename):
    # send_from_directory only serves files inside the posters folder.
    return send_from_directory(POSTERS_DIR, filename)


@app.get("/<path:filename>")
def website_files(filename):
    if filename in PUBLIC_FILES:
        return send_from_directory(BASE_DIR, filename)
    return error("Not found.", 404)


# --------------------------------------------------------------------------
# Start
# --------------------------------------------------------------------------

init_db()

if __name__ == "__main__":
    # 127.0.0.1 = only your own computer can open the site.
    # Use host="0.0.0.0" if friends on the same Wi-Fi should open it too.
    app.run(host="127.0.0.1", port=5000, debug=True)