import os
import mysql.connector
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from config import DB_PASSWORD

app = Flask(__name__)
CORS(app)

def get_conn():
    return mysql.connector.connect(
        host = 'localhost',
        user = 'Nonso',
        password = DB_PASSWORD,
        database = 'menu'       
    )

@app.route('/menu')
def get_item():
    conn = get_conn()
    cur = conn.cursor(dictionary=True)
    cur.execute('SELECT items, cost from menu')
    
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(rows)

if __name__ == "__main__":
    app.run(debug=True)