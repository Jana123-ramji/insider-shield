# InsiderShield
AI-Powered Insider Threat Detection and Prevention System

An advanced full-stack application (MERN + Python AI) that monitors user activities, detects insider threats via machine learning, and prevents data leakage using DLP and Watermarking.

## Core Features
1. **Real-Time Dashboard**: React frontend displaying user activities, risk scores, AI predictions, and block decisions using dynamic charts and live feed.
2. **AI Anomaly Detection**: Flask-based AI engine using Scikit-Learn's Isolation Forest algorithm to detect deviations from normal behavior.
3. **Data Loss Prevention (DLP)**: Node.js logic that automatically blocks actions with risk scores exceeding the safety threshold (>70).
4. **Watermarking**: Appends invisible tracker strings containing user IDs to downloaded documents for forensic tracing.
5. **Encryption Module**: Secures sensitive files at rest with AES-256-CBC encryption.

---

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- Python (3.9+)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017/` or update `.env` with a remote URI)

### 1. AI Engine (Python Flask)
```bash
cd ai-engine
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
# source venv/bin/activate

pip install flask scikit-learn numpy pandas
python app.py
```
*Runs on http://localhost:5000*

### 2. Backend Server (Node.js)
```bash
cd backend
npm install
npm run start # or node server.js
```
*Runs on http://localhost:4000*

**To run the simulator:**
```bash
cd backend
node simulator.js
```

### 3. Frontend Dashboard (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
*Runs on http://localhost:5173*

---

## Workflow & Demo Guide for Hackathon

### Demonstrating Insider Attack (The Simulator)
1. Ensure all services are running (MongoDB, AI Engine, Backend, Frontend).
2. Start the `simulator.js` script in the backend. 
3. The simulator randomly generates behavior for employees (Login, View Dashboard). 
4. **10% of the time, the simulator will execute a high-risk anomaly:** `Mass Download Customer Data` with a Risk Score > 75.

### Dashboard Detection & Blocking
- Watch the **Frontend React Dashboard**.
- Normal activities (green) will scroll into the **Live Activity Feed**, and Risk Score lines will stay low.
- When the Simulator triggers the anomaly:
  - The API calls the Python AI Engine.
  - The AI outputs `ANOMALY`.
  - The Node.js DLP engine sees Risk > 70 and flags it as `BLOCKED`.
  - The Dashboard flashes a **Red Alert** showing the exact User, Time, Risk Score, and action blocked.

### Demonstrating Watermarking
In the `backend/utils/watermark.js`, whenever a "Download Report" API is called, `applyWatermark` is running. This embeds tracking info (`[WATERMARK] User: ID + Timestamp`) inside the file before the user can download it. During the demo:
1. Explain that if an insider steals a file (even one below the block threshold), the file gets watermarked.
2. Show the `watermarked_...` files generated in the `backend/temp/` folder.
3. Open the file to reveal the hidden tracker connecting the document back to the malicious user.

---

## Integration with Cybersecurity Tools

Although not directly coded, you can enhance the demo with industry-standard cyber tools:

### Wireshark (Network Monitoring)
- **Where it fits:** Use Wireshark to monitor traffic between the Simulator and the Backend.
- **Demo:** Show packets where an insider is transmitting a large payload to an external IP, explaining how Network monitoring complements the AI DLP system.

### Nmap (Internal Scanning)
- **Where it fits:** Insiders often scan internal subnets to find vulnerable databases before extracting data.
- **Demo:** Run an Nmap scan on the local subnet (`nmap -sS -p 1-1024 192.168.1.0/24`). Show how the InsiderShield system *could* ingest Nmap scan alerts to artificially increase the user's Risk Score before the download even happens.

### Burp Suite / OWASP ZAP (Data Leak via Web Requests)
- **Where it fits:** An insider might try to bypass the frontend and hit the API endpoints directly using modified requests to exfiltrate data.
- **Demo:** Open Burp Suite, proxy your browser, and attempt to send a modified `POST /api/download` request. InsiderShield's DLP logic blocks it on the server-side, and you receive a `403 Forbidden` or `Blocked` response directly in Burp Suite.
