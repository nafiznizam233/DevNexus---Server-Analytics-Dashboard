from flask import Flask, jsonify
import random
import time

app = Flask(__name__)

SERVER_NAME = "DevNexus-Core-01"

@app.route('/')
def home():
    return jsonify({
        "status": "Online",
        "server": SERVER_NAME,
        "message": "Welcome to DevNexus API Backend"
    })

@app.route('/api/stats')
def get_stats():
    cpu = random.randint(10, 90)
    memory = random.randint(30, 80)
    active_users = random.randint(500, 1200)
    
    return jsonify({
        "cpu_usage": f"{cpu}%",
        "memory_usage": f"{memory}%",
        "active_users": active_users,
        "health_status": "Good" if cpu < 80 else "Critical"
    })

@app.route('/api/logs')
def get_logs():
    logs = [
        {"id": 1, "type": "info", "msg": "User logged in from IP 192.168.0.1"},
        {"id": 2, "type": "warning", "msg": "High memory usage detected"},
        {"id": 3, "type": "success", "msg": "Database backup completed"}
    ]
    return jsonify(logs)

if __name__ == '__main__':
    print(f"Starting {SERVER_NAME}...")
    app.run(debug=True, port=5000)
