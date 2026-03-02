const API_BASE = 'http://192.168.1.133:3000/api'; // Assuming backend is accessible on local network

// State
let currentUser = null;
let currentPumpId = null;
let pumpsData = [];
let html5QrcodeScanner = null;
let shiftTotal = 0;

// Views
const views = {
    login: document.getElementById('view-login'),
    dashboard: document.getElementById('view-dashboard'),
    pumpControl: document.getElementById('view-pump-control'),
    scanner: document.getElementById('view-scanner'),
    history: document.getElementById('view-history')
};

function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[viewName].classList.add('active');

    // Handle scanner cleanup
    if (viewName !== 'scanner' && html5QrcodeScanner) {
        html5QrcodeScanner.clear().catch(err => console.error("Failed to clear scanner", err));
        html5QrcodeScanner = null;
    }

    // Handle scanner init
    if (viewName === 'scanner') {
        initScanner();
    }
}

// Navigation Listeners
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetView = btn.getAttribute('data-target').replace('view-', '');

        // Update active state on nav buttons
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        switchView(targetView);
    });
});

document.getElementById('btn-back-to-dash').addEventListener('click', () => {
    selectedPumpId = null;
    switchView('dashboard');
    document.querySelector('.nav-btn[data-target="view-dashboard"]').classList.add('active');
});

// Authentication
document.getElementById('btn-login').addEventListener('click', async () => {
    const rfid = document.getElementById('login-id').value.trim();
    const pin = document.getElementById('login-pin').value.trim();
    const btn = document.getElementById('btn-login');

    if (!rfid || !pin) {
        alert("Please enter both your Attendant ID (or RFID) and PIN.");
        return;
    }

    try {
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Authenticating...`;
        btn.disabled = true;

        const res = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_or_rfid: rfid, pin: pin })
        });

        if (res.ok) {
            const attendant = await res.json();
            currentUser = attendant;
            document.getElementById('current-user-name').textContent = attendant.name;
            switchView('dashboard');
            startPollingPumps();
        } else {
            const error = await res.json();
            alert(error.message || "Authentication failed.");
        }
    } catch (e) {
        console.error("Auth Error", e);
        alert("Network error connecting to API. Please ensure the server is running.");
    } finally {
        btn.innerHTML = `Authenticate <i class="fa-solid fa-arrow-right"></i>`;
        btn.disabled = false;
    }
});

document.getElementById('btn-logout').addEventListener('click', () => {
    currentUser = null;
    currentPumpId = null;
    switchView('login');
});

// Pumps Logic
function startPollingPumps() {
    // Initial mockup data
    if (pumpsData.length === 0) {
        pumpsData = [
            { id: 1, status: 'available', volume: 0, amount: 0, fuelType: 'Regular 87' },
            { id: 2, status: 'dispensing', volume: 14.5, amount: 45.20, fuelType: 'Premium 93' },
            { id: 3, status: 'unpaid', volume: 20.0, amount: 62.00, fuelType: 'Diesel' },
            { id: 4, status: 'available', volume: 0, amount: 0, fuelType: 'Regular 87' }
        ];
    }

    renderPumps();

    // Simulate real-time updates for the app
    setInterval(() => {
        let changed = false;
        pumpsData.forEach(p => {
            if (p.status === 'dispensing') {
                p.volume += 0.5;
                p.amount = p.volume * 3.10; // dummy price
                if (p.volume > 20) p.status = 'unpaid';
                changed = true;
            }
        });

        if (changed) {
            renderPumps();
            if (currentPumpId) updatePumpControlView();
        }
    }, 1000);
}

function renderPumps() {
    const grid = document.getElementById('pump-grid');
    grid.innerHTML = '';

    pumpsData.forEach(pump => {
        const card = document.createElement('div');
        card.className = `pump-card ${pump.status}`;
        card.innerHTML = `
            <div class="pump-header">
                <i class="fa-solid fa-gas-pump pump-icon"></i>
                <div class="pump-status-dot">${pump.status}</div>
            </div>
            <div class="pump-body">
                <div class="pump-amt">$${pump.amount.toFixed(2)}</div>
                <div class="pump-vol">${pump.volume.toFixed(2)} L</div>
            </div>
            <div style="font-size: 12px; font-weight: 600; color: var(--text-muted); margin-top: 4px;">Pump #${pump.id}</div>
        `;

        card.addEventListener('click', () => {
            currentPumpId = pump.id;
            updatePumpControlView();
            switchView('pumpControl');
        });

        grid.appendChild(card);
    });
}

// Pump Control Logic
function updatePumpControlView() {
    const pump = pumpsData.find(p => p.id === currentPumpId);
    if (!pump) return;

    document.getElementById('ctrl-pump-id').textContent = `Pump #${pump.id}`;
    document.getElementById('ctrl-pump-status').textContent = pump.status.toUpperCase();
    document.getElementById('ctrl-pump-status').style.color =
        pump.status === 'available' ? 'var(--success)' :
            pump.status === 'dispensing' ? 'var(--primary)' : 'var(--warning)';

    document.getElementById('ctrl-pump-volume').innerHTML = `${pump.volume.toFixed(2)} <small>L</small>`;
    document.getElementById('ctrl-pump-amount').textContent = `$${pump.amount.toFixed(2)}`;
    document.getElementById('ctrl-pump-fuel').textContent = `Fuel: ${pump.fuelType}`;

    // Buttons state
    const btnAuth = document.getElementById('btn-auth-pump');
    const btnStop = document.getElementById('btn-stop-pump');
    const btnCash = document.getElementById('btn-pay-cash');
    const btnQR = document.getElementById('btn-pay-qr');

    btnAuth.disabled = pump.status !== 'available';
    btnStop.disabled = pump.status !== 'dispensing';
    btnCash.disabled = pump.status !== 'unpaid';
    btnQR.disabled = pump.status !== 'unpaid';

    btnAuth.onclick = () => { pump.status = 'dispensing'; updatePumpControlView(); };
    btnStop.onclick = () => { pump.status = 'unpaid'; updatePumpControlView(); };
    btnCash.onclick = () => processPayment('Cash');
    btnQR.onclick = () => {
        // Switch to scanner to scan customer QR
        switchView('scanner');
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.nav-btn[data-target="view-scanner"]').classList.add('active');
    };
}

function processPayment(method) {
    const pump = pumpsData.find(p => p.id === currentPumpId);
    if (!pump) return;

    // Add to history
    shiftTotal += pump.amount;
    document.getElementById('shift-total-amount').textContent = `$${shiftTotal.toFixed(2)}`;

    const historyList = document.getElementById('history-list');
    const emptyMsg = historyList.querySelector('.history-empty');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.innerHTML = `
        <div>
            <div style="font-weight: 600;">Pump #${pump.id} - ${method}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${new Date().toLocaleTimeString()}</div>
        </div>
        <div style="font-weight: 700; color: var(--success);">$${pump.amount.toFixed(2)}</div>
    `;
    historyList.prepend(li);

    alert(`Payment Processed Successfully via ${method}!`);

    // Reset pump
    pump.status = 'available';
    pump.volume = 0;
    pump.amount = 0;

    switchView('dashboard');
}

// Scanner Logic
function initScanner() {
    html5QrcodeScanner = new Html5Qrcode("qr-reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrcodeScanner.start({ facingMode: "environment" }, config, onScanSuccess)
        .catch(err => {
            console.error(err);
            // Ignore error or show alert if camera lacks permission
        });
}

function onScanSuccess(decodedText, decodedResult) {
    console.log(`Scan result: ${decodedText}`);
    html5QrcodeScanner.stop();

    // Simulate lookup based on scanned text
    document.getElementById('qr-reader').style.display = 'none';
    const resultCard = document.getElementById('scan-result-card');
    resultCard.style.display = 'block';

    document.getElementById('scanned-customer-name').textContent = "Fleet Customer (Scanned)";
    document.getElementById('scanned-customer-balance').textContent = "Credit Available: $500.00";

    document.getElementById('btn-apply-scanned').onclick = () => {
        if (currentPumpId) {
            processPayment('Fleet QR');
        } else {
            alert("Customer loaded. Please select a pump to apply payment.");
            switchView('dashboard');
        }

        // Reset Scanner UI for next time
        resultCard.style.display = 'none';
        document.getElementById('qr-reader').style.display = 'block';
    };
}
