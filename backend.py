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
#pretty self explanatory

@app.route('/menu')
#route that changes based on the db ur using and how much of it ur using
def get_item():
    conn = get_conn()
    cur = conn.cursor(dictionary=True)
    cur.execute('SELECT items, cost from menu')
    #query that changes depending on what you need from the database
    
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify(rows)

if __name__ == "__main__":
    app.run(debug=True)
    
##Do I really have to understand dis like that🧐
#other than knowing what parts get switched out depending on the database and queries I want to use