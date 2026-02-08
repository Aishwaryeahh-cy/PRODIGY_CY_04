# 🛡️ Ethical Keylogger Monitoring Dashboard

A professional, cybersecurity-themed web application designed for **educational purposes** and **authorized security demonstrations**. This tool allows users to monitor keyboard input locally through a web-based dashboard with real-time feedback.

---

## ⚖️ Ethical Use & Disclaimer

> [!IMPORTANT]
> This project is created for **Educational Purposes ONLY**.
> Unauthorized use of keylogging software is illegal and unethical. Ensure you have explicit, written consent before monitoring any device that you do not personally own.

**By using this software, you agree to:**
- Use it only on systems you own or have authorization to test.
- Not use it for malicious intent or data theft.
- Abide by all local and international cybersecurity laws.

---

## ✨ Features

- **Real-Time Monitoring**: Live feed of keystrokes delivered via AJAX.
- **Cybersecurity UI**: Dark mode dashboard with neon green "Matrix" aesthetics.
- **Consent Enforcement**: Built-in modal requiring user agreement before logging begins.
- **Analytics**: Keystroke counter and session uptime tracker.
- **Log Management**: Download or WIPE logs directly from the browser.
- **Local Storage**: All data remains strictly on the host machine.

---

## 🛠️ Tech Stack

- **Backend**: Python 3.x, Flask
- **Monitoring**: `pynput` library
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (Vanilla)
- **Styling**: Modern CSS Grid/Flexbox with Glowing effects

---

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ethical-keylogger-web.git
cd ethical-keylogger-web
```

### 2. Install Dependencies
Ensure you have Python installed, then run:
```bash
pip install -r requirements.txt
```

### 3. Run the Application
```bash
python app.py
```

### 4. Access the Dashboard
Open your browser and navigate to:
`http://127.0.0.1:5000`

---

## 📖 How it Works (Educational)

Keyloggers work by hooking into the Operating System's input stream. This application uses the `pynput` library to listen to "Key Press" events.

1. **Listener Thread**: The `keyboard.Listener` runs in a background thread to prevent freezing the web server.
2. **Event Mapping**: Every key press triggers a callback that formats the key (e.g., converting `Key.space` to `[SPACE]`) and appends it to a local text file.
3. **Frontend Polling**: The React-free frontend uses `fetch()` to request the latest logs from the Flask API every 2 seconds, updating the screen without a page refresh.

---

## 📁 Project Structure

```text
ethical_keylogger_web/
│
├── app.py              # Flask Web Server & API
├── keylogger.py        # Core Keylogger Logic (pynput)
├── templates/
│   └── index.html      # Dashboard UI
├── static/
│   ├── style.css       # Cybersecurity Styling
│   └── script.js       # Frontend Logic
├── logs/               # Local Log Storage
├── requirements.txt    # Python Dependencies
└── README.md           # Documentation
```

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
