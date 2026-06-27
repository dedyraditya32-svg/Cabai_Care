from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
import joblib
import numpy as np
import cv2
import os
from skimage.feature import graycomatrix, graycoprops

app = FastAPI(title="CabaiCare ML API")

# 1. Pengecekan dan Load Model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

required_models = {
    "scaler": os.path.join(BASE_DIR, "scaler.pkl"),
    "label_encoder": os.path.join(BASE_DIR, "label_encoder.pkl"),
    "mlp_model": os.path.join(BASE_DIR, "mlp_model.pkl"),
    "kmeans_model": os.path.join(BASE_DIR, "kmeans_model.pkl")
}

for name, path in required_models.items():
    if not os.path.exists(path):
        print(f"WARNING: File {path} tidak ditemukan. Pastikan file tersedia.")

try:
    scaler = joblib.load(required_models["scaler"])
    label_encoder = joblib.load(required_models["label_encoder"])
    mlp_model = joblib.load(required_models["mlp_model"])
    kmeans_model = joblib.load(required_models["kmeans_model"])
except Exception as e:
    print(f"Gagal memuat model: {e}")
    print("Menunggu model .pkl diunggah ke direktori...")

# Kamus Solusi Penyakit (Sesuai 7 Klasifikasi)
SOLUTIONS = {
    "whitefly": "Gunakan pestisida nabati (mimba/bawang putih) atau jamur Beauveria bassiana.",
    "yellowish": "Cabut tanaman terinfeksi. Gunakan varietas tahan virus dan kendalikan vektor serangga.",
    "damping-off": "Kurangi kelembapan tanah, gunakan fungisida berbahan aktif propamokarb hidroklorida.",
    "leaf curl virus": "Cabut dan bakar tanaman bergejala. Semprotkan insektisida untuk membasmi kutu kebul.",
    "leaf spot": "Lakukan sanitasi kebun, gunakan fungisida berbahan aktif mankozeb atau klorotalonil.",
    "veinal mottle virus": "Kendalikan kutu daun (aphids) sebagai vektor. Gunakan perangkap kuning (yellow trap).",
    "healthy": "Pertahankan perawatan rutin, pemupukan berimbang, dan pengairan yang cukup."
}

def extract_features(image):
    try:
        img_bgr = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)
        img_bgr = cv2.resize(img_bgr, (224, 224))
        img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)

        mean_r, mean_g, mean_b = np.mean(img_rgb[:, :, 0]), np.mean(img_rgb[:, :, 1]), np.mean(img_rgb[:, :, 2])
        std_r, std_g, std_b = np.std(img_rgb[:, :, 0]), np.std(img_rgb[:, :, 1]), np.std(img_rgb[:, :, 2])

        hist_r = np.histogram(img_rgb[:, :, 0], bins=10, range=(0, 255))[0]
        hist_g = np.histogram(img_rgb[:, :, 1], bins=10, range=(0, 255))[0]
        hist_b = np.histogram(img_rgb[:, :, 2], bins=10, range=(0, 255))[0]

        gray = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2GRAY)
        gray_resized = cv2.resize(gray, (128, 128))

        glcm = graycomatrix(gray_resized, distances=[1], angles=[0, np.pi/4, np.pi/2, 3*np.pi/4], symmetric=True, normed=True)

        contrast = np.mean(graycoprops(glcm, 'contrast'))
        dissimilarity = np.mean(graycoprops(glcm, 'dissimilarity'))
        homogeneity = np.mean(graycoprops(glcm, 'homogeneity'))
        energy = np.mean(graycoprops(glcm, 'energy'))
        correlation = np.mean(graycoprops(glcm, 'correlation'))

        features = np.concatenate([
            [mean_r, mean_g, mean_b, std_r, std_g, std_b],
            hist_r, hist_g, hist_b,
            [contrast, dissimilarity, homogeneity, energy, correlation]
        ])
        return features.astype(np.float32)
    except Exception as e:
        return None

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    try:
        # Konversi byte stream ke format yang bisa dibaca OpenCV
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB) # Sesuaikan input awal

        features = extract_features(image)
        if features is None:
            return JSONResponse(status_code=400, content={"status": "error", "message": "Gagal memproses gambar."})

        input_data = np.array([features])
        scaled_data = scaler.transform(input_data)
        
        # Prediksi MLP
        prediction_encoded = mlp_model.predict(scaled_data)
        prediction_label = label_encoder.inverse_transform(prediction_encoded)
        hasil_penyakit = prediction_label[0].replace("__", " ")
        
        # Prediksi K-Means (Keparahan)
        target_dtype = kmeans_model.cluster_centers_.dtype
        kmeans_input = np.ascontiguousarray(scaled_data, dtype=target_dtype)
        cluster = kmeans_model.predict(kmeans_input)[0]
        
        severity_levels = {0: "Ringan", 1: "Sedang", 2: "Berat", 3: "Sangat Berat"}
        tingkat_keparahan = severity_levels.get(cluster, "Tidak diketahui")
        
        if "healthy" in hasil_penyakit.lower():
            tingkat_keparahan = "Aman (Daun Sehat)"

        # Mencari solusi berdasarkan nama penyakit
        solusi = "Solusi umum: Lakukan observasi lanjutan pada tanaman."
        for key, sol in SOLUTIONS.items():
            if key in hasil_penyakit.lower():
                solusi = sol
                break

        return JSONResponse(content={
            "status": "success",
            "disease": hasil_penyakit.title(),
            "severity": tingkat_keparahan,
            "solution": solusi
        })

    except Exception as e:
        return JSONResponse(status_code=500, content={"status": "error", "message": str(e)})