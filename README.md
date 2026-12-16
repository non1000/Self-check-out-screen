# Checkout Screen

A receipt-style ordering page. Type a menu item, pick it from an autocomplete list, and watch the receipt and running total update, like a cashier keying in items without barcodes.

**Live demo:** https://non1000.github.io/REPO-NAME/

> The live demo reads the menu from `menu.json`. The Flask and MySQL back end in this repo powers the same page when run locally (see below).

## Features

- Landing screen with an **ORDER** button that switches to the ordering screen
- Autocomplete suggestions that filter as you type (case-insensitive, first 8 matches)
- "Item not on list" message when nothing matches
- Add an item by clicking a suggestion or pressing **Enter**
- Receipt rows showing item name and price
- Running total that updates with every item added
- Black-and-white monospace receipt styling

## Tech stack

| Part | Tools |
|---|---|
| Front end | HTML, CSS, vanilla JavaScript |
| Back end | Python, Flask, Flask-CORS |
| Database | MySQL (`mysql-connector-python`) |
| Hosting | GitHub Pages (front end only) |

## How it works

```
Browser (HTML/JS)  →  Flask (port 5000)  →  MySQL (port 3306)
```

1. When the page loads, JavaScript calls `GET /menu` on the Flask server once and stores the result in a `menu` array.
2. If Flask isn't reachable (for example on GitHub Pages), the page falls back to `menu.json`, which holds the same data.
3. Everything after that happens in the browser: typing filters `menu`, adding an item pushes it onto a `receipt` array, and `render()` redraws the receipt and total from that array.

## Run it locally

**1. Install dependencies**

```bash
pip install flask flask-cors mysql-connector-python
```

**2. Create the database**

The back end expects a database named `menu` with a table named `menu`:

```sql
CREATE DATABASE menu;
USE menu;

CREATE TABLE menu (
  items VARCHAR(100) NOT NULL,
  cost DECIMAL(6,2) NOT NULL
);
```

Fill it with the entries from `menu.json`, or your own.

**3. Add your database password**

`backend.py` reads the MySQL password from a private `config.py`, which isn't included in this repo. Create it next to `backend.py`:

```python
DB_PASSWORD = "your-mysql-password"
```

Update the `user` in `backend.py` if your MySQL user isn't `Nonso`.

**4. Start the server**

```bash
python backend.py
```

Check it at `http://127.0.0.1:5000/menu`. You should see the menu as JSON.

**5. Open the page**

Open the HTML file with VS Code's Live Server (or any static server). The page will fetch the menu from Flask.

## Project structure

```
.
├── index.html       # page structure and JavaScript
├── style.css        # styling
├── menu.json        # menu data used when Flask isn't running
├── backend.py       # Flask API: GET /menu
└── README.md
```

## Notes

- Menu prices are mostly rough fast-food average prices, used as sample data.
- `debug=True` is on in `backend.py` for development and should be turned off in production for anyone running this.

## What I learned

This was my first project connecting a front end to a back end. The main takeaways:

- How `fetch` and Promises work, and why `response.json()` needs its parentheses
- Keeping data in arrays (`menu`, `receipt`) and drawing the screen from them, instead of reading values back off the page
- Using `filter` to get many matches and `find` to get one
- Why the browser can't talk to MySQL directly, and how Flask sits in between
- Using `%s` placeholders to prevent SQL injection when a query includes outside input
- Keeping secrets out of Git with `.gitignore`, and why `__pycache__` can leak them too
- Why GitHub Pages can't run a back end, and how a JSON fallback keeps the demo working

## Ideas for next steps

- Remove button on each receipt row
- Item quantities (e.g. "2x Taco")
- Keyboard navigation for the suggestion list
- A "Place order" route that saves orders to MySQL, with prices looked up on the server
- Create print receipt page