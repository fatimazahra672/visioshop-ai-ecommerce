import os
import numpy as np
import pickle
import random
from tensorflow.keras.applications.resnet50 import ResNet50, preprocess_input
from tensorflow.keras.preprocessing import image
from numpy.linalg import norm
from PIL import Image

os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

DATASET_PATH = 'static/dataset'
FEATURES_PATH = 'static/features.pkl'
OPTIMIZED_PATH = 'static/dataset_optimized'

CATEGORIES = ['Smartphones', 'Laptops', 'Headphones', 'Cameras', 'Smartwatches', 'Tablets']

CATEGORY_PRICING = {
    'Smartphones': {
        'prefix': 'Smartphone',
        'tiers': [('Entrée de gamme', 3500, 5500), ('Milieu de gamme', 5500, 8500), ('Haut de gamme', 8500, 14000)]
    },
    'Laptops': {
        'prefix': 'Ordinateur Portable',
        'tiers': [('Bureautique', 6500, 9500), ('Professionnel', 9500, 16000), ('Gaming & Création', 16000, 25000)]
    },
    'Headphones': {
        'prefix': 'Casque Audio',
        'tiers': [('Bluetooth', 100, 180), ('Sans Fil', 180, 280), ('Réduction de Bruit', 280, 400)]
    },
    'Cameras': {
        'prefix': 'Appareil Photo',
        'tiers': [('Compact Expert', 5500, 9500), ('Hybride', 9500, 22000), ('Professionnel', 22000, 45000)]
    },
    'Smartwatches': {
        'prefix': 'Montre Connectée',
        'tiers': [('Sport', 100, 160), ('Fitness', 160, 230), ('Premium', 230, 300)]
    },
    'Tablets': {
        'prefix': 'Tablette',
        'tiers': [('Multimédia', 1800, 4500), ('Pro', 4500, 9500), ('Ultra', 9500, 15000)]
    }
}

def generate_product_name_and_price(category, index):
    config = CATEGORY_PRICING.get(category, {'prefix': category, 'tiers': [('Standard', 1000, 3000)]})
    prefix = config['prefix']
    tiers = config['tiers']

    tier_index = index % len(tiers)
    tier_name, min_price, max_price = tiers[tier_index]

    price_range = max_price - min_price
    position = (index % 10) / 10.0
    base_price = min_price + (price_range * position)
    base_price = round(base_price / 100) * 100

    model_number = f"#{index + 1:02d}"
    product_name = f"{prefix} {tier_name} {model_number}"

    has_discount = random.random() < 0.6

    if has_discount:
        discount_percent = random.randint(10, 35)
        original_price = base_price
        final_price = base_price * (1 - discount_percent / 100)
        final_price = round(final_price / 100) * 100
        return product_name, final_price, original_price, discount_percent
    else:
        return product_name, base_price, None, 0

def crop_and_center_image(input_path, output_path, target_size=800):
    try:
        img = Image.open(input_path)
        if img.mode in ('RGBA', 'LA', 'P'):
            background = Image.new('RGB', img.size, (255, 255, 255))
            if img.mode == 'P':
                img = img.convert('RGBA')
            background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
            img = background
        elif img.mode != 'RGB':
            img = img.convert('RGB')

        img_array = np.array(img)
        non_white = np.any(img_array < 230, axis=2)
        rows = np.any(non_white, axis=1)
        cols = np.any(non_white, axis=0)

        if rows.any() and cols.any():
            row_min, row_max = np.where(rows)[0][[0, -1]]
            col_min, col_max = np.where(cols)[0][[0, -1]]
            img_cropped = img.crop((col_min, row_min, col_max + 1, row_max + 1))
        else:
            img_cropped = img

        product_target_size = int(target_size * 0.90)
        img_cropped.thumbnail((product_target_size, product_target_size), Image.Resampling.LANCZOS)

        final_img = Image.new('RGB', (target_size, target_size), (255, 255, 255))
        offset_x = (target_size - img_cropped.width) // 2
        offset_y = (target_size - img_cropped.height) // 2
        final_img.paste(img_cropped, (offset_x, offset_y))

        final_img.save(output_path, 'PNG', quality=95)
        return True
    except:
        return False

all_images = []
for category in CATEGORIES:
    category_path = os.path.join(DATASET_PATH, category)
    if os.path.exists(category_path):
        images = [f for f in os.listdir(category_path) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp'))]
        for img_file in images:
            all_images.append({
                'category': category,
                'filename': img_file,
                'path': os.path.join(category, img_file),
                'full_path': os.path.join(category_path, img_file)
            })

if not all_images:
    exit()

os.makedirs(OPTIMIZED_PATH, exist_ok=True)
for category in CATEGORIES:
    os.makedirs(os.path.join(OPTIMIZED_PATH, category), exist_ok=True)

for img_info in all_images:
    filename_without_ext = os.path.splitext(img_info['filename'])[0]
    output_filename = f"{filename_without_ext}.png"
    output_path = os.path.join(OPTIMIZED_PATH, img_info['category'], output_filename)

    if crop_and_center_image(img_info['full_path'], output_path):
        img_info['optimized_path'] = output_path
        img_info['optimized_relative'] = f"static/dataset_optimized/{img_info['category']}/{output_filename}"
    else:
        img_info['optimized_path'] = img_info['full_path']
        img_info['optimized_relative'] = f"static/dataset/{img_info['path']}"

model = ResNet50(weights='imagenet', include_top=False, input_shape=(224, 224, 3), pooling='avg')

feature_list = []
image_ids = []
product_data = {}
category_counters = {cat: 0 for cat in CATEGORIES}

for img_info in all_images:
    try:
        img_path = img_info.get('optimized_path', img_info['full_path'])
        img = image.load_img(img_path, target_size=(224, 224))
        img_array = image.img_to_array(img)
        expanded = np.expand_dims(img_array, axis=0)
        preprocessed = preprocess_input(expanded)
        features = model.predict(preprocessed, verbose=0)
        flattened = features.flatten()
        normalized_features = flattened / norm(flattened)
        
        feature_list.append(normalized_features)
        relative_path = img_info.get('optimized_relative', f"static/dataset/{img_info['category']}/{img_info['filename']}")
        image_ids.append(relative_path)

        category = img_info['category']
        index = category_counters[category]
        category_counters[category] += 1

        product_name, product_price, original_price, discount = generate_product_name_and_price(category, index)
        
        rating = round(random.uniform(4.2, 4.9), 1)
        reviews = random.randint(150, 3500)

        metadata = {
            'name': product_name,
            'category': category,
            'price': product_price,
            'rating': rating,
            'reviews': reviews
        }

        if original_price:
            metadata['originalPrice'] = original_price
            metadata['discount'] = discount

        product_data[relative_path] = metadata

    except:
        continue

with open(FEATURES_PATH, 'wb') as f:
    pickle.dump(feature_list, f)
    pickle.dump(image_ids, f)
    pickle.dump(product_data, f)