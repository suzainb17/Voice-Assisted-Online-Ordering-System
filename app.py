from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

# Database Connection

def connect_db():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

# Create Table

def create_table():
    conn = connect_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_name TEXT,
            quantity INTEGER,
            customer_name TEXT,
            address TEXT
        )
    ''')
    conn.commit()
    conn.close()

create_table()

# Home Route
@app.route('/login')
def login():
    return render_template('login.html')
@app.route('/')
def home():
    return render_template('index.html')

# Order Route
@app.route('/place_order', methods=['POST'])
def place_order():
    data = request.json

    product_name = data['product_name']
    quantity = data['quantity']
    customer_name = data['customer_name']
    address = data['address']

    conn = connect_db()
    conn.execute(
        'INSERT INTO orders (product_name, quantity, customer_name, address) VALUES (?, ?, ?, ?)',
        (product_name, quantity, customer_name, address)
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Order placed successfully"})

@app.route('/admin')
def admin():

    conn = connect_db()

    orders = conn.execute(
        'SELECT * FROM orders'
    ).fetchall()

    conn.close()

    return render_template(
        'admin.html',
        orders=orders
    )

if __name__ == '__main__':
    app.run(debug=True)

