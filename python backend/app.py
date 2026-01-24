from flask import Flask, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

CAT_API_KEY = "live_qdLlzSpvuFK1sw3UVGI1PXPiE7WutBSnji5PMtnVSrnFnfC5awcyRi1QZJkfoogp"  # optional but recommended
CAT_API_URL = "https://api.thecatapi.com/v1/images/search"

@app.route("/api/cat/<breed>", methods=["GET"])
def get_cat_by_breed(breed):
    headers = {
        "x-api-key": CAT_API_KEY
    }

BREED_NAME_TO_ID = {
    "bengal": "beng",
    "persian": "pers",
    "siamese": "siam",
    "abyssinian": "abys",
    "ragdoll": "ragd"
}
breed_id = BREED_NAME_TO_ID.get(breed.lower(), breed.lower())
    params = {
        "limit": 3,
        "breed_ids": breed_id
    }

    response = requests.get(CAT_API_URL, headers=headers, params=params)

    if response.status_code != 200:
        return jsonify({"error": "Cat API error"}), 500

    data = response.json()

    if not data:
        return jsonify({"error": "Breed not found"}), 404

    images = [item["url"] for item in data]

    return jsonify({
        "breed": breed,
        "images": images
    })


@app.route("/api/test", methods=["GET"])
def test():
    return jsonify({"message": "Flask backend is working!"})


if __name__ == "__main__":
    app.run(port=8000, debug=True)
