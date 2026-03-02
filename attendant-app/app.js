const API_BASE = 'http://localhost:3000/api'; // Assuming backend is accessible on local network

// State
let currentUser = null;
let currentPumpId = null;
let currentPaymentMethod = null;
let currentInputMode = 'amount'; // 'amount' or 'volume'
let pumpsData = [];
let html5QrcodeScanner = null;
let shiftTotal = 0;

// Views
const views = {
    login: document.getElementById('view-login'),
    dashboard: document.getElementById('view-dashboard'),
    paymentMethod: document.getElementById('view-payment-method'),
    amountEntry: document.getElementById('view-amount-entry'),
    scanner: document.getElementById('view-scanner'),
    receipt: document.getElementById('view-receipt'),
    history: document.getElementById('view-history')
};

function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active'));
    if (views[viewName]) {
        views[viewName].classList.add('active');
    }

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

// Nav Listeners (Bottom Tabs)
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetView = btn.getAttribute('data-target').replace('view-', '');
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        switchView(targetView);
    });
});

// Authentication / NFC Simulation
document.getElementById('btn-login').addEventListener('click', async () => {
    const rfid = document.getElementById('login-id').value.trim();
    const pin = document.getElementById('login-pin').value.trim();
    const btn = document.getElementById('btn-login');

    if (!rfid) {
        alert("Please tap NFC, scan RFID, or enter Attendant ID manually.");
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
        // Fallback for demo purposes if backend isn't reachable
        alert("Network error connecting to API. Falling back to Demo Mode.");
        currentUser = { name: "Demo Attendant", id: 999 };
        document.getElementById('current-user-name').textContent = "Demo Attendant";
        switchView('dashboard');
        startPollingPumps();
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


// ----------------
// PUMP SELECTION
// ----------------
function startPollingPumps() {
    // Initial mockup data
    if (pumpsData.length === 0) {
        pumpsData = [
            { id: 1, status: 'available', volume: 0, amount: 0, fuelType: 'Regular 87' },
            { id: 2, status: 'dispensing', volume: 14.5, amount: 45.20, fuelType: 'Premium 93' },
            { id: 3, status: 'available', volume: 0, amount: 0, fuelType: 'Diesel' },
            { id: 4, status: 'available', volume: 0, amount: 0, fuelType: 'Regular 87' }
        ];
    }
    renderPumps();
}

function renderPumps() {
    const grid = document.getElementById('pump-grid');
    grid.innerHTML = '';

    pumpsData.forEach(pump => {
        const card = document.createElement('div');
        // Force pump status styling for visual if needed. Using available as default state for POS flow.
        card.className = `pump-card available`;
        card.innerHTML = `
            <div class="pump-header" style="justify-content: center; margin-bottom: 8px;">
                <div class="pump-status-dot" style="position: absolute; top: 10px; right: 10px;">Select</div>
            </div>
            <div style="text-align: center;">
                <i class="fa-solid fa-gas-pump pump-icon"></i>
            </div>
            <div style="text-align: center; font-size: 18px; font-weight: 800; color: #000; margin-top: 8px;">Pump ${pump.id}</div>
        `;
        card.style.position = 'relative'; // Ensure absolute dot positioning works

        card.addEventListener('click', () => {
            currentPumpId = pump.id;
            document.getElementById('pay-flow-pump-title').textContent = `Pump #${pump.id}`;
            switchView('paymentMethod');
        });

        grid.appendChild(card);
    });
}

// ----------------
// PAYMENT FLOW
// ----------------

document.getElementById('btn-back-to-dash').addEventListener('click', () => {
    currentPumpId = null;
    switchView('dashboard');
});

// User Selects Payment Method
document.querySelectorAll('.select-payment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentPaymentMethod = btn.getAttribute('data-method');

        if (currentPaymentMethod === 'QR Code') {
            switchView('scanner');
        } else {
            setupAmountEntry();
            switchView('amountEntry');
        }
    });
});

document.getElementById('btn-back-to-payment-from-qr').addEventListener('click', () => {
    switchView('paymentMethod');
});

document.getElementById('btn-back-to-payment').addEventListener('click', () => {
    switchView('paymentMethod');
});

// Setup Amount Screen
function setupAmountEntry() {
    document.getElementById('lbl-selected-method').textContent = currentPaymentMethod;
    document.getElementById('lbl-entry-pump').textContent = `Pump #${currentPumpId}`;
    document.getElementById('input-fuel-value').value = '';

    // Default to Amount
    setEntryMode('amount');
}

document.getElementById('toggle-amount').addEventListener('click', () => setEntryMode('amount'));
document.getElementById('toggle-volume').addEventListener('click', () => setEntryMode('volume'));

function setEntryMode(mode) {
    currentInputMode = mode;
    const btnAmt = document.getElementById('toggle-amount');
    const btnVol = document.getElementById('toggle-volume');

    if (mode === 'amount') {
        btnAmt.className = 'btn btn-primary';
        btnVol.className = 'btn btn-outline';
        document.getElementById('lbl-entry-input').textContent = 'Enter Amount ($)';
        document.getElementById('input-fuel-value').placeholder = '0.00';
    } else {
        btnAmt.className = 'btn btn-outline';
        btnVol.className = 'btn btn-primary';
        document.getElementById('lbl-entry-input').textContent = 'Enter Volume (L)';
        document.getElementById('input-fuel-value').placeholder = '0.0 L';
    }
}


// Process Order Click
document.getElementById('btn-process-order').addEventListener('click', () => {
    const val = parseFloat(document.getElementById('input-fuel-value').value);
    if (isNaN(val) || val <= 0) {
        alert("Please enter a valid amount or volume.");
        return;
    }

    const printChecked = document.getElementById('chk-print-receipt').checked;

    // Calculate dummy values based on mode
    const pricePerLiter = 3.20;
    let finalAmount = 0;
    let finalVolume = 0;

    if (currentInputMode === 'amount') {
        finalAmount = val;
        finalVolume = val / pricePerLiter;
    } else {
        finalVolume = val;
        finalAmount = val * pricePerLiter;
    }

    // Add to history
    shiftTotal += finalAmount;
    document.getElementById('shift-total-amount').textContent = `$${shiftTotal.toFixed(2)}`;

    const historyList = document.getElementById('history-list');
    const emptyMsg = historyList.querySelector('.history-empty');
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement('li');
    li.innerHTML = `
        <div>
            <div style="font-weight: 600;">Pump #${currentPumpId} - ${currentPaymentMethod}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${new Date().toLocaleTimeString()}</div>
        </div>
        <div style="font-weight: 700; color: var(--success);">$${finalAmount.toFixed(2)}</div>
    `;
    historyList.prepend(li);

    // Show Success/Receipt
    showReceipt(currentPumpId, currentPaymentMethod, finalAmount, finalVolume, printChecked);
});

function showReceipt(pumpId, method, amount, volume, wantsPrint) {
    document.getElementById('rcpt-order-id').textContent = Math.floor(100000 + Math.random() * 900000);
    document.getElementById('rcpt-pump').textContent = `Pump #${pumpId}`;
    document.getElementById('rcpt-method').textContent = method;
    document.getElementById('rcpt-volume').textContent = `${volume.toFixed(2)} L`;
    document.getElementById('rcpt-total').textContent = `$${amount.toFixed(2)}`;

    // Hide print options if they didn't want one, or show them if they do
    const printBtn = document.getElementById('btn-print-receipt');
    if (wantsPrint) {
        printBtn.style.display = 'block';
    } else {
        printBtn.style.display = 'none';
    }

    switchView('receipt');
}

// Receipt Completion
document.getElementById('btn-print-receipt').addEventListener('click', () => {
    // In real app, sends to bluetooth printer
    alert("Sending to Receipt Printer...");
    finishOrder();
});

document.getElementById('btn-no-print').addEventListener('click', () => {
    finishOrder();
});

function finishOrder() {
    currentPumpId = null;
    currentPaymentMethod = null;
    switchView('dashboard');
}


// ----------------
// Scanner Logic
// ----------------
function initScanner() {
    html5QrcodeScanner = new Html5Qrcode("qr-reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrcodeScanner.start({ facingMode: "environment" }, config, onScanSuccess)
        .catch(err => {
            console.error(err);
        });
}

function onScanSuccess(decodedText, decodedResult) {
    console.log(`Scan result: ${decodedText}`);
    html5QrcodeScanner.stop();

    document.getElementById('qr-reader').style.display = 'none';
    const resultCard = document.getElementById('scan-result-card');
    resultCard.style.display = 'block';

    document.getElementById('scanned-customer-name').textContent = "Fleet Customer (Scanned)";
    document.getElementById('scanned-customer-balance').textContent = "$500.00 Limit";

    document.getElementById('btn-apply-scanned').onclick = () => {
        resultCard.style.display = 'none';
        document.getElementById('qr-reader').style.display = 'block';

        setupAmountEntry();
        switchView('amountEntry');
    };
}
