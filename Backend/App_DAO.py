import mysql.connector

def get_connection():
    return mysql.connector.connect(
        user='root',
        password='4545',
        host='127.0.0.1',
        database='product_orders'
    )

def getAllProducts():
    db = get_connection()
    cursor = db.cursor(dictionary=True)   # returns dict instead of tuple
    cursor.execute("SELECT * FROM products ORDER BY id DESC")
    result = cursor.fetchall()
    db.close()
    return result

def insertProduct(product, qty, name):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        query = "INSERT INTO products (product, qty, name) VALUES (%s, %s, %s)"
        values = (product, qty, name)

        cursor.execute(query, values)
        connection.commit()
        return True

    except mysql.connector.Error as err:
        print(" Error:", err)
        return False


def updateProduct(id, product, qty, name):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        query = " UPDATE products SET product = %s, qty = %s, name = %s WHERE id = %s "
        values = (product, qty, name, id)

        cursor.execute(query, values)
        connection.commit()
        return True

    except mysql.connector.Error as err:
        print("Error:", err)
        return False


def deleteproduct(id):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        query = " DELETE FROM products WHERE id = %s "
        values = (id,)

        cursor.execute(query, values)
        connection.commit()
        return True

    except mysql.connector.Error as err:
        print("Error:", err)
        return False