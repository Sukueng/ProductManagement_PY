import flask
from flask import Flask, request, jsonify
from flask_cors import CORS

from Backend import App_DAO

app = flask.Flask(__name__)
CORS(app)
@app.route("/getproduct", methods=["GET"])
def getproduct():
    products = App_DAO.getAllProducts()
    response = flask.jsonify(products)
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response

@app.route("/addproduct", methods=["POST"])
def addproduct():
    data = request.get_json()
    print(data)
    App_DAO.insertProduct(data['product'],data['qty'],data['name'])
    return flask.jsonify({"message": "OK"})

@app.route("/updateproduct", methods=["POST"])
def updateproduct():
    data = request.get_json()
    print("data is ",data)
    App_DAO.updateProduct(data['id'],data['product'],data['qty'],data['name'])
    return flask.jsonify({"message": "OK"})

@app.route("/deleteproduct", methods=["POST"])
def deleteproduct():
    data = request.get_json()
    print("data is ",data)
    App_DAO.deleteproduct(data['id'])
    return flask.jsonify({"message": "OK"})


if __name__ == "__main__":
    app.run(debug=False,port=5000)

