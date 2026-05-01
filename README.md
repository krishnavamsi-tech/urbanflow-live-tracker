# UrbanFlow: Smart Bus Tracking System

UrbanFlow is a precision real-time tracking platform that connects drivers and passengers through a live GPS telemetry loop. 

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+
- Python 3.8+
- pip (Python package manager)

### 2. Setup Backend (Telemetry Server)
```bash
# Go to backend folder
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the server
python server.py
```
The server will start on `http://localhost:5000`.

### 3. Setup Frontend (Dashboard & Portal)
```bash
# Go to frontend folder
cd frontend

# Install dependencies
npm install

# Start the application
npm run dev
```
Open `http://localhost:3000` to view the passenger dashboard.
Open `http://localhost:3000/driver` to access the driver GPS broadcast portal.

## 🛠️ Project Structure
- **/frontend/app**: Next.js 16 frontend application logic.
- **/frontend/app/driver**: Dedicated portal for vehicle GPS broadcasting.
- **/frontend/app/components**: Reusable UI components (Live Map, Network Diagnostics, Hero Cards).
- **/backend/server.py**: Python Flask backend for real-time telemetry distribution.
- **REPORT.md**: Full technical report and system architecture.

## ✨ Key Features
- **Real-time Map**: Live bus movements with dynamic pathing to "Bus Stand".
- **Hardware Link**: Uses native browser Geolocation API for sub-meter accuracy from smartphone sensors.
- **Telemetry Health**: Live latency and fleet tracking statistics.
- **Deployment Ready**: Fully configured for Vercel and Render deployments.

---
*Created as a submission for UrbanFlow Transit Solutions.*
