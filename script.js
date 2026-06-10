// DOM Elements
const navBtns = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');
const pumpBtn = document.getElementById('pump-btn');
const autoBtn = document.getElementById('auto-btn');
const alertBtn = document.getElementById('alert-btn');

// State
let pumpActive = false;
let autoMode = false;
let sensorData = {
    soilMoisture: 65,
    humidity: 72,
    temperature: 28,
    waterLevel: 80
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateSensorReadings();
    setInterval(updateSensorReadings, 3000); // Update every 3 seconds
});

// Tab Navigation
function setupEventListeners() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    pumpBtn.addEventListener('click', togglePump);
    autoBtn.addEventListener('click', toggleAutoMode);
    alertBtn.addEventListener('click', showAllAlerts);
}

function switchTab(tabName) {
    // Remove active class from all tabs and buttons
    tabContents.forEach(tab => tab.classList.remove('active'));
    navBtns.forEach(btn => btn.classList.remove('active'));

    // Add active class to selected tab and button
    document.getElementById(tabName).classList.add('active');
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
}

// Pump Control
function togglePump() {
    pumpActive = !pumpActive;
    updatePumpUI();
    
    if (pumpActive) {
        addAlert('💦 Water Pump Started', 'Pump is now running', 'info');
    } else {
        addAlert('⏹️ Water Pump Stopped', 'Pump has been stopped', 'warning');
    }
}

// Auto Mode Control
function toggleAutoMode() {
    autoMode = !autoMode;
    updateAutoModeUI();
    
    if (autoMode) {
        addAlert('🤖 Auto Mode Enabled', 'System will automatically control irrigation', 'success');
    } else {
        addAlert('🤖 Auto Mode Disabled', 'Manual control enabled', 'info');
    }
}

// Update UI for pump
function updatePumpUI() {
    const statusSpan = pumpBtn.querySelector('.btn-status');
    if (pumpActive) {
        pumpBtn.classList.add('active');
        statusSpan.textContent = 'ON';
        document.getElementById('pump-status').textContent = 'RUNNING';
    } else {
        pumpBtn.classList.remove('active');
        statusSpan.textContent = 'OFF';
        document.getElementById('pump-status').textContent = 'OFF';
    }
}

// Update UI for auto mode
function updateAutoModeUI() {
    const statusSpan = autoBtn.querySelector('.btn-status');
    if (autoMode) {
        autoBtn.classList.add('active');
        statusSpan.textContent = 'ON';
        document.getElementById('auto-status').textContent = 'Enabled';
    } else {
        autoBtn.classList.remove('active');
        statusSpan.textContent = 'OFF';
        document.getElementById('auto-status').textContent = 'Disabled';
    }
}

// Simulate sensor readings
function updateSensorReadings() {
    // Simulate realistic sensor fluctuations
    sensorData.soilMoisture = Math.max(20, Math.min(100, sensorData.soilMoisture + (Math.random() - 0.5) * 5));
    sensorData.humidity = Math.max(30, Math.min(100, sensorData.humidity + (Math.random() - 0.5) * 4));
    sensorData.temperature = Math.max(15, Math.min(40, sensorData.temperature + (Math.random() - 0.5) * 2));
    sensorData.waterLevel = Math.max(10, Math.min(100, sensorData.waterLevel + (Math.random() - 0.5) * 3));

    // Auto pump activation based on soil moisture
    if (autoMode && sensorData.soilMoisture < 40 && !pumpActive) {
        pumpActive = true;
        updatePumpUI();
        addAlert('💧 Auto Pump Activated', 'Soil moisture is low', 'warning');
    } else if (autoMode && sensorData.soilMoisture > 75 && pumpActive) {
        pumpActive = false;
        updatePumpUI();
        addAlert('✓ Soil Moisture Optimal', 'Pump has been turned off', 'success');
    }

    // Update UI
    updateSensorUI();
    updateLastUpdate();
    checkAlerts();
}

// Update sensor UI
function updateSensorUI() {
    // Soil Moisture
    const soilValue = Math.round(sensorData.soilMoisture);
    document.getElementById('soil-moisture').textContent = soilValue + '%';
    document.getElementById('soil-fill').style.width = soilValue + '%';
    document.getElementById('soil-status').textContent = getSoilStatus(soilValue);

    // Humidity
    const humidityValue = Math.round(sensorData.humidity);
    document.getElementById('humidity').textContent = humidityValue + '%';
    document.getElementById('humidity-fill').style.width = humidityValue + '%';
    document.getElementById('humidity-status').textContent = getHumidityStatus(humidityValue);

    // Temperature
    const tempValue = Math.round(sensorData.temperature);
    document.getElementById('temperature').textContent = tempValue + '°C';
    document.getElementById('temp-fill').style.width = (tempValue / 40) * 100 + '%';
    document.getElementById('temp-status').textContent = getTempStatus(tempValue);

    // Water Level
    const waterValue = Math.round(sensorData.waterLevel);
    document.getElementById('water-level').textContent = waterValue + '%';
    document.getElementById('water-fill').style.width = waterValue + '%';
    document.getElementById('water-status').textContent = getWaterStatus(waterValue);
}

// Status determination functions
function getSoilStatus(value) {
    if (value < 30) return 'Too Dry ⚠️';
    if (value < 50) return 'Dry 💧';
    if (value < 70) return 'Good ✓';
    return 'Wet 💦';
}

function getHumidityStatus(value) {
    if (value < 40) return 'Low ⚠️';
    if (value < 60) return 'Normal ✓';
    if (value < 80) return 'Optimal ✓';
    return 'High 💦';
}

function getTempStatus(value) {
    if (value < 15) return 'Cold ❄️';
    if (value < 25) return 'Normal ✓';
    if (value < 35) return 'Hot 🔥';
    return 'Very Hot ⚠️';
}

function getWaterStatus(value) {
    if (value < 20) return 'Low ⚠️';
    if (value < 50) return 'Moderate';
    if (value < 80) return 'Good ✓';
    return 'Full 💧';
}

// Check for critical alerts
function checkAlerts() {
    if (sensorData.soilMoisture < 25) {
        addAlert('⚠️ Critical: Soil Very Dry', 'Urgent irrigation needed', 'danger');
    }

    if (sensorData.temperature > 35) {
        addAlert('🔥 High Temperature Alert', 'Temperature exceeds optimal range', 'danger');
    }

    if (sensorData.waterLevel < 15) {
        addAlert('💧 Water Tank Low', 'Refill water supply soon', 'warning');
    }
}

// Alert Management
const alerts = [];
const maxAlerts = 10;

function addAlert(title, message, type = 'info') {
    const alert = {
        id: Date.now(),
        title,
        message,
        type,
        time: new Date().toLocaleTimeString()
    };

    // Check if similar alert already exists in last 5 seconds
    const recentSimilar = alerts.some(a => 
        a.title === title && (Date.now() - a.id) < 5000
    );

    if (recentSimilar) return;

    alerts.unshift(alert);
    if (alerts.length > maxAlerts) {
        alerts.pop();
    }

    updateAlertsUI();
}

function updateAlertsUI() {
    const container = document.getElementById('alerts-container');
    container.innerHTML = '';

    alerts.slice(0, 3).forEach(alert => {
        const alertEl = document.createElement('div');
        alertEl.className = `alert-item alert-${alert.type}`;
        alertEl.innerHTML = `
            <span class="alert-icon">${getAlertIcon(alert.type)}</span>
            <div class="alert-content">
                <p class="alert-title">${alert.title}</p>
                <p class="alert-time">Just now</p>
            </div>
        `;
        container.appendChild(alertEl);
    });

    // Show empty state if no alerts
    if (alerts.length === 0) {
        container.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 20px;">No recent alerts</p>';
    }
}

function getAlertIcon(type) {
    const icons = {
        success: '✓',
        info: 'ℹ',
        warning: '⚠️',
        danger: '✕'
    };
    return icons[type] || 'ℹ';
}

function showAllAlerts() {
    // Create modal with all alerts
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: var(--card-bg);
        border: 2px solid var(--border-color);
        border-radius: 12px;
        padding: 30px;
        max-width: 500px;
        max-height: 80vh;
        overflow-y: auto;
        color: white;
    `;

    modalContent.innerHTML = `
        <h2 style="color: var(--primary-color); margin-bottom: 20px;">All Alerts (${alerts.length})</h2>
        ${alerts.map(alert => `
            <div style="padding: 15px; margin-bottom: 10px; background: rgba(0,0,0,0.2); border-radius: 8px; border-left: 4px solid ${getAlertColor(alert.type)};">
                <p style="font-weight: bold; margin: 0 0 5px 0;">${alert.title}</p>
                <p style="margin: 0; font-size: 0.9em; color: var(--text-secondary);">${alert.time}</p>
            </div>
        `).join('')}
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close';
    closeBtn.style.cssText = `
        width: 100%;
        padding: 12px;
        margin-top: 20px;
        background: var(--primary-color);
        color: #000;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
    `;
    closeBtn.onclick = () => document.body.removeChild(modal);
    
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}

function getAlertColor(type) {
    const colors = {
        success: 'var(--primary-color)',
        info: 'var(--secondary-color)',
        warning: 'var(--warning-color)',
        danger: 'var(--danger-color)'
    };
    return colors[type] || 'var(--secondary-color)';
}

// Update last update time
function updateLastUpdate() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('last-update').textContent = timeString;
}

// System health check
function updateSystemHealth() {
    let health = 'Good';
    if (sensorData.soilMoisture < 20 || sensorData.waterLevel < 15) {
        health = 'Warning';
    }
    if (sensorData.soilMoisture < 10 || sensorData.waterLevel < 5 || sensorData.temperature > 38) {
        health = 'Critical';
    }
    document.getElementById('system-health').textContent = health;
}
