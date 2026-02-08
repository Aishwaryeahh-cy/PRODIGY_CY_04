from flask import Flask, render_template, jsonify, send_file, request
from keylogger import Keylogger
import os
import threading
import time

app = Flask(__name__)

# Initialize the global keylogger instance
# In a production app, you might use a more robust session management
logger = Keylogger()

@app.route('/')
def index():
    """Renders the main dashboard."""
    return render_template('index.html')

@app.route('/api/start', methods=['POST'])
def start_logging():
    """Starts the keylogging process."""
    if not logger.is_running:
        logger.start()
        return jsonify({"status": "success", "message": "Keylogger started successfully."})
    return jsonify({"status": "info", "message": "Keylogger is already running."})

@app.route('/api/stop', methods=['POST'])
def stop_logging():
    """Stops the keylogging process."""
    if logger.is_running:
        logger.stop()
        return jsonify({"status": "success", "message": "Keylogger stopped successfully."})
    return jsonify({"status": "info", "message": "Keylogger is not running."})

@app.route('/api/status', methods=['GET'])
def get_status():
    """Returns the current status of the keylogger."""
    return jsonify({
        "is_running": logger.is_running,
        "key_count": logger.key_count,
        "log_file": logger.log_file
    })

@app.route('/api/logs/live', methods=['GET'])
def live_logs():
    """Returns the current content of the log file for the live feed."""
    return jsonify({"logs": logger.get_logs()})

@app.route('/api/logs/download', methods=['GET'])
def download_logs():
    """Allows downloading the log file."""
    if os.path.exists(logger.log_file):
        return send_file(logger.log_file, as_attachment=True)
    return jsonify({"status": "error", "message": "Log file not found."}), 404

@app.route('/api/logs/clear', methods=['POST'])
def clear_logs():
    """Clears all recorded logs."""
    logger.clear_logs()
    return jsonify({"status": "success", "message": "Logs cleared successfully."})

if __name__ == '__main__':
    # Ensure the logs directory exists
    if not os.path.exists('logs'):
        os.makedirs('logs')
        
    print("Starting Ethical Keylogger Dashboard...")
    print("Dashboard available at http://127.0.0.1:5000")
    
    # Run the Flask app
    app.run(debug=True, use_reloader=False) # use_reloader=False prevents double starting the listener
