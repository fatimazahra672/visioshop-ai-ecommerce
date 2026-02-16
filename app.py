@app.route('/api/text_search', methods=['POST'])
def text_search():
    data = request.get_json()
    if not data or 'query' not in data:
        return jsonify({'error': 'Aucune requête texte fournie.'}), 400

    query = data['query'].lower()
    if not product_data:
        return jsonify({'error': 'Base de données vide.'}), 500

    results = []
    for img_path, prod in product_data.items():
        name = str(prod.get('name', '')).lower()
        category = str(prod.get('category', '')).lower()
        if query in name or query in category:
            img_url = f"http://127.0.0.1:5000/api/image/{img_path}"
            result_item = {
                'image_path': img_url,
                'category': prod.get('category', 'product'),
                'name': prod.get('name', 'Produit'),
                'price': prod.get('price', 0),
                'rating': prod.get('rating', 4.5),
                'reviews': prod.get('reviews', 100)
            }
            if 'originalPrice' in prod:
                result_item['originalPrice'] = prod['originalPrice']
            if 'discount' in prod:
                result_item['discount'] = prod['discount']
            results.append(result_item)

    return jsonify({'results': results, 'total_found': len(results)})
import os
import numpy as np
import pickle
from tensorflow.keras.applications.resnet50 import ResNet50, preprocess_input
from tensorflow.keras.preprocessing import image
from numpy.linalg import norm
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from sklearn.neighbors import NearestNeighbors
from werkzeug.utils import secure_filename
from PIL import Image, ImageEnhance
import io
import traceback

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = 'static/uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

print("Chargement du modèle ResNet50...")
model = ResNet50(weights='imagenet', include_top=False, input_shape=(224, 224, 3), pooling='avg')

feature_path = 'static/features.pkl'
try:
    with open(feature_path, 'rb') as f:
        feature_list = pickle.load(f)
        image_paths = pickle.load(f)
        product_data = pickle.load(f)
    print(f"Base chargée : {len(image_paths)} images avec métadonnées.")
except Exception as e:
    print(f"Erreur chargement features: {e}")
    feature_list = []
    image_paths = []
    product_data = {}

def extract_features(img_path, model):
    try:
        input_shape = (224, 224)
        img = image.load_img(img_path, target_size=input_shape)
        img_array = image.img_to_array(img)
        expanded_img_array = np.expand_dims(img_array, axis=0)
        preprocessed_img = preprocess_input(expanded_img_array)
        features = model.predict(preprocessed_img, verbose=0)
        flattened_features = features.flatten()
        normalized_features = flattened_features / norm(flattened_features)
        return normalized_features
    except:
        return None

@app.route('/api/search', methods=['POST'])
def search():
    if 'file' not in request.files:
        return jsonify({'error': 'Aucun fichier'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Pas de fichier'}), 400

    if file:
        try:
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)

            query_features = extract_features(filepath, model)

            if query_features is None:
                return jsonify({'error': 'Erreur image'}), 500

            if len(feature_list) == 0:
                return jsonify({'error': 'Base de données vide.'}), 500

            n_neighbors = min(50, len(feature_list))
            neighbors = NearestNeighbors(n_neighbors=n_neighbors, algorithm='brute', metric='euclidean')
            neighbors.fit(feature_list)
            distances, indices = neighbors.kneighbors([query_features])

            best_match_path = image_paths[indices[0][0]]
            best_product = product_data.get(best_match_path, {})
            detected_category = best_product.get('category', 'default')

            print(f"Meilleur match: {best_match_path}")
            print(f"Catégorie détectée: {detected_category}")

            results_same_category = []
            results_other_category = []

            for i in range(n_neighbors):
                idx = indices[0][i]
                distance = distances[0][i]
                img_path = image_paths[idx]

                product_info = product_data.get(img_path, {})
                category = product_info.get('category', 'product')

                img_url = f"http://127.0.0.1:5000/api/image/{img_path}"

                similarity = max(0, min(100, int((1 - distance) * 100)))

                result_item = {
                    'image_path': img_url,
                    'score': float(distance),
                    'similarity': similarity,
                    'category': category,
                    'name': product_info.get('name', 'Produit'),
                    'price': product_info.get('price', 0),
                    'rating': product_info.get('rating', 4.5),
                    'reviews': product_info.get('reviews', 100)
                }

                if 'originalPrice' in product_info:
                    result_item['originalPrice'] = product_info['originalPrice']
                if 'discount' in product_info:
                    result_item['discount'] = product_info['discount']

                if category == detected_category:
                    results_same_category.append(result_item)
                else:
                    results_other_category.append(result_item)

            results = results_same_category[:15] + results_other_category[:5]

            print(f"Résultats: {len(results_same_category)} de la catégorie '{detected_category}', {len(results_other_category)} autres")

            return jsonify({
                'results': results,
                'detected_category': detected_category,
                'total_found': len(results)
            })

        except Exception as e:
            print(f"Erreur: {e}")
            traceback.print_exc()
            return jsonify({'error': str(e)}), 500

@app.route('/api/image/<path:image_path>')
def serve_upscaled_image(image_path):
    try:
        if image_path.startswith('static/dataset_optimized/'):
            full_path = image_path
        elif image_path.startswith('static/dataset/'):
            full_path = image_path
        else:
            optimized_path = os.path.join('static/dataset_optimized', image_path)
            original_path = os.path.join('static/dataset', image_path)

            if os.path.exists(optimized_path):
                full_path = optimized_path
            else:
                full_path = original_path

        print(f"Demande d'image: {image_path}")
        print(f"Chemin complet: {full_path}")

        if not os.path.exists(full_path):
            print(f"Image non trouvée: {full_path}")
            return jsonify({'error': 'Image non trouvée'}), 404

        img = Image.open(full_path)

        if img.mode in ('RGBA', 'LA', 'P'):
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode in ('RGBA', 'LA') else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        original_size = img.size
        print(f"Taille originale: {original_size}")

        scale_factor = max(5, 400 / max(img.width, img.height))
        new_size = (int(img.width * scale_factor), int(img.height * scale_factor))

        print(f"Nouvelle taille: {new_size} (facteur: {scale_factor:.1f}x)")

        img_upscaled = img.resize(new_size, Image.Resampling.LANCZOS)

        enhancer = ImageEnhance.Sharpness(img_upscaled)
        img_upscaled = enhancer.enhance(1.5)

        img_io = io.BytesIO()
        img_upscaled.save(img_io, 'JPEG', quality=98, optimize=True)
        img_io.seek(0)

        print(f"Image upscalée et servie")

        return send_file(img_io, mimetype='image/jpeg')

    except Exception as e:
        print(f"Erreur upscaling: {e}")
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)