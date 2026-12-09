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

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES Modules)
- **Icons & Fonts**: Lucide Icons, Google Fonts (`Inter`, `Outfit`)
- **Backend / Auth / DB**: Firebase Authentication & Cloud Firestore
- **IoT Integration**: ESP32 + Blynk Cloud REST API

## Local Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/AaryanVitalkar/Diabetes-and-CKD-Detection.git
   cd Diabetes-and-CKD-Detection
   ```
2. Copy the example configuration files and add your own credentials:
   - Copy `config.example.js` to `config.js` and enter your Blynk Auth Token.
   - Copy `firebase-config.example.js` to `firebase-config.js` and enter your Firebase project configuration.
3. Serve the folder using any local static server (required for ES modules), for example:
   ```bash
   npx serve .
   ```
   or VS Code Live Server, and open it in your browser.

> **Disclaimer**: Research prototype for screening demonstration purposes only. Not intended to replace standard clinical blood glucose or HbA1c diagnostic testing.
