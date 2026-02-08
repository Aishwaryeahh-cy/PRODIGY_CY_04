document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const consentModal = document.getElementById('consentModal');
    const agreeBtn = document.getElementById('agreeBtn');
    const declineBtn = document.getElementById('declineBtn');

    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const clearBtn = document.getElementById('clearBtn');

    const statusBadge = document.getElementById('statusBadge');
    const statusText = document.getElementById('statusText');
    const liveFeed = document.getElementById('liveFeed');
    const keyCount = document.getElementById('keyCount');
    const sessionTime = document.getElementById('sessionTime');
    const logPath = document.getElementById('logPath');

    let startTime = null;
    let timerInterval = null;
    let pollingInterval = null;

    // --- Modal Logic ---
    agreeBtn.addEventListener('click', () => {
        consentModal.classList.add('hidden');
        initDashboard();
    });

    declineBtn.addEventListener('click', () => {
        alert("Authorization is required to use this tool. Application will now close.");
        window.location.href = "https://www.google.com"; // Redirect away
    });

    // --- Dashboard Initialization ---
    function initDashboard() {
        updateStatus();
        // Start periodic polling
        pollingInterval = setInterval(updateDashboard, 2000);
    }

    async function updateDashboard() {
        await updateStatus();
        await fetchLogs();
    }

    // --- API Calls ---

    async function updateStatus() {
        try {
            const response = await fetch('/api/status');
            const data = await response.json();

            keyCount.textContent = data.key_count;
            logPath.textContent = data.log_file;

            if (data.is_running) {
                statusBadge.classList.add('status-active');
                statusText.textContent = 'MONITORING ACTIVE';
                startBtn.classList.add('hidden');
                stopBtn.classList.remove('hidden');

                if (!startTime) {
                    startTime = Date.now();
                    startTimer();
                }
            } else {
                statusBadge.classList.remove('status-active');
                statusText.textContent = 'SYSTEM IDLE';
                startBtn.classList.remove('hidden');
                stopBtn.classList.add('hidden');
                stopTimer();
                startTime = null;
            }
        } catch (error) {
            console.error('Error fetching status:', error);
        }
    }

    async function fetchLogs() {
        try {
            const response = await fetch('/api/logs/live');
            const data = await response.json();

            if (data.logs) {
                // Formatting logs for display
                liveFeed.textContent = data.logs;
                // Auto-scroll to bottom
                liveFeed.scrollTop = liveFeed.scrollHeight;
            } else {
                liveFeed.innerHTML = '<span style="color: #444;">> System idle. Waiting for keystrokes...</span>';
            }
        } catch (error) {
            console.error('Error fetching logs:', error);
        }
    }

    startBtn.addEventListener('click', async () => {
        const response = await fetch('/api/start', { method: 'POST' });
        const data = await response.json();
        updateStatus();
    });

    stopBtn.addEventListener('click', async () => {
        const response = await fetch('/api/stop', { method: 'POST' });
        const data = await response.json();
        updateStatus();
    });

    downloadBtn.addEventListener('click', () => {
        window.location.href = '/api/logs/download';
    });

    clearBtn.addEventListener('click', async () => {
        if (confirm("Are you sure you want to permanently delete all logs?")) {
            const response = await fetch('/api/logs/clear', { method: 'POST' });
            const data = await response.json();
            liveFeed.textContent = "";
            updateStatus();
        }
    });

    // --- Timer Logic ---
    function startTimer() {
        if (timerInterval) return;
        timerInterval = setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTime) / 1000);
            const mins = Math.floor(elapsed / 60);
            const secs = elapsed % 60;
            sessionTime.textContent = `${mins}m ${secs}s`;
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }
});
