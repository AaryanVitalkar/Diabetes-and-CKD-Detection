# BreathSense AI — Smart Non-Invasive Diabetes Detection System

A web-based non-invasive diabetes screening application that combines IoT breath-sensor data (via Blynk Cloud & ESP32) with an on-device Machine Learning Decision Tree classifier and Firebase patient authentication/history tracking.

## Features

- **Patient Authentication & Profile**: Firebase Auth registration, login, and Firestore-backed patient profiles.
- **Live IoT Sensor Sync**: Fetches exhaled breath acetone (ppm), ambient temperature (°C), and humidity (%) directly from an ESP32 via the Blynk Cloud REST API.
- **On-Device ML Screening**: Client-side Decision Tree model (`score()` in `app.js`) evaluating diabetes risk from age, BMI, temperature, humidity, and breath acetone levels.
- **Auto-Calculated BMI**: Real-time BMI calculation and categorization from height and weight.
- **Checkup History**: Persistent screening records synced with Cloud Firestore and `localStorage`.
- **Diet & Precautions Guide**: Post-diagnosis dietary recommendations and lifestyle guidelines.

## Tech Stack

- **Frontend**: HTML5, CSS3, Javascript
- **Backend / Auth / DB**: Firebase Authentication & Cloud Firestore
- **IoT Integration**: ESP32 + Blynk Cloud REST API
