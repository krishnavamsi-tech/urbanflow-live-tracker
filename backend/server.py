import os
import time
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

active_buses = {}

@app.route("/update", methods=["POST", "OPTIONS"])
def update_location():
    # Handle preflight CORS requests
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"}), 200

    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "No JSON data received"}), 400
    
    bus_id = data.get("bus_id", "unknown")
    
    # Store data for the specific bus
    active_buses[bus_id] = { 
        "bus_id": bus_id,
        "lat": data.get("lat"),
        "lon": data.get("lon"),
        "timestamp": time.time()
    }
    
    print(f"Telemetry Received for {bus_id}: {data} from {request.remote_addr}")
    return jsonify({"status": "received", "bus_id": bus_id}), 200

@app.route("/get", methods=["GET"])
def get_locations():
    # Returns the entire fleet status as a dictionary
    return jsonify(active_buses), 200

if __name__ == "__main__":
    print("==================================================")
    print("  UrbanFlow - Simplified Telemetry Backend")
    print("==================================================")
    print("  Endpoints:")
    print("  -> POST /update (Receiver)")
    print("  -> GET  /get    (Distributor)")
    print("")
    
    # Render and Railway provide a PORT environment variable
    port = int(os.environ.get("PORT", 5000))
    print(f"  Running securely on http://0.0.0.0:{port} ...")
    app.run(host="0.0.0.0", port=port, debug=False)
