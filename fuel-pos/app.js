// Initialize Dashboard Time
function updateTime() {
    const timeElement = document.getElementById('current-time');
    if (!timeElement) return;

    const now = new Date();
    const options = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    };
    timeElement.textContent = now.toLocaleString('en-US', options).replace(',', ' •');
}

// Start clock
setInterval(updateTime, 1000);
updateTime();

// --- Dropdown Logic ---
document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const container = toggle.closest('.nav-dropdown-container');
        container.classList.toggle('open');
    });
});

// --- Navigation Logic ---
document.getElementById('nav-dashboard').onclick = (e) => {
    if (e) e.preventDefault();
    document.getElementById('nav-transactions').classList.remove('active');
    document.getElementById('nav-attendants').classList.remove('active');
    document.getElementById('nav-settings').classList.remove('active');
    document.getElementById('nav-dashboard').classList.add('active');

    // Remove active from dropdown items
    document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));

    hideAllViews();
    document.getElementById('dashboard-view').style.display = 'block';
    const pos = document.getElementById('dashboard-pos');
    if (pos) pos.style.display = 'flex';

    // Optional: Refresh pump grid
    if (typeof renderPumps === 'function') renderPumps();
};

document.getElementById('nav-transactions').onclick = (e) => {
    if (e) e.preventDefault();
    document.getElementById('nav-dashboard').classList.remove('active');
    document.getElementById('nav-attendants').classList.remove('active');
    document.getElementById('nav-settings').classList.remove('active');
    document.getElementById('nav-transactions').classList.add('active');

    // Remote active from dropdown items
    document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));

    hideAllViews();
    document.getElementById('transactions-view').style.display = 'flex';
    fetchTransactions();
};

document.getElementById('nav-attendants').onclick = (e) => {
    if (e) e.preventDefault();
    document.getElementById('nav-dashboard').classList.remove('active');
    document.getElementById('nav-transactions').classList.remove('active');
    document.getElementById('nav-settings').classList.remove('active');
    document.getElementById('nav-attendants').classList.add('active');

    // Remote active from dropdown items
    document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));

    hideAllViews();
    document.getElementById('attendants-view').style.display = 'flex';
    fetchAttendants();
};


const navReportFuel = document.getElementById('nav-report-fuel');
if (navReportFuel) {
    navReportFuel.onclick = (e) => {
        if (e) e.preventDefault();
        // Remove active states from main nav
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');

        // Remove active from other dropdown items, set this one
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportFuel.classList.add('active');

        // Hide other views
        // Hide other views
        hideAllViews();
        // Show reports view
        document.getElementById('reports-view').style.display = 'flex';
        fetchFuelSummary();
    };
}


const navReportTax = document.getElementById('nav-report-tax');
if (navReportTax) {
    navReportTax.onclick = (e) => {
        if (e) e.preventDefault();
        // Remove active states from main nav
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');

        // Remove active from other dropdown items, set this one
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportTax.classList.add('active');

        // Hide other views
        hideAllViews();
        document.getElementById('tax-report-view').style.display = 'flex';
        fetchTaxSummary();
    };
}


const navSettings = document.getElementById('nav-settings');
if (navSettings) {
    navSettings.onclick = (e) => {
        if (e) e.preventDefault();

        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.add('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));

        hideAllViews();

        const settingsView = document.getElementById('settings-view');
        if (settingsView) settingsView.style.display = 'flex';

        fetchGlobalSettings();
    };
}

// --- Pump Analysis Navigation Add ---
const navReportPump = document.getElementById('nav-report-pump');
if (navReportPump) {
    navReportPump.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportPump.classList.add('active');

        hideAllViews();
        document.getElementById('pump-analysis-view').style.display = 'flex';
        fetchPumpAnalysis();
    };
}


// --- Pump/Nozzle Sales Navigation Add ---
const navReportNozzle = document.getElementById('nav-report-nozzle');
if (navReportNozzle) {
    navReportNozzle.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportNozzle.classList.add('active');

        hideAllViews();

        const nozzleView = document.getElementById('pump-nozzle-sales-view');
        if (nozzleView) nozzleView.style.display = 'flex';

        fetchPumpNozzleSales();
    };
}

// --- Price History Navigation Add ---
const navReportPriceHistory = document.getElementById('nav-report-price-history');
if (navReportPriceHistory) {
    navReportPriceHistory.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportPriceHistory.classList.add('active');

        hideAllViews();

        const priceHistoryView = document.getElementById('price-history-view');
        if (priceHistoryView) priceHistoryView.style.display = 'flex';

        fetchPriceHistory();
    };
}

// --- Promo/Discount Navigation Add ---
const navReportPromo = document.getElementById('nav-report-promo');
if (navReportPromo) {
    navReportPromo.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportPromo.classList.add('active');

        hideAllViews();

        const promoView = document.getElementById('promo-report-view');
        if (promoView) promoView.style.display = 'flex';

        fetchPromoReport();
    };
}

// --- Periodic Sales Navigation Add ---
const navReportPeriodicSales = document.getElementById('nav-report-periodic-sales');
if (navReportPeriodicSales) {
    navReportPeriodicSales.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportPeriodicSales.classList.add('active');

        hideAllViews();

        const periodicSalesView = document.getElementById('periodic-sales-view');
        if (periodicSalesView) periodicSalesView.style.display = 'flex';

        fetchPeriodicSales();
    };
}

// --- Sales Record Navigation Add ---
const navReportSalesRecord = document.getElementById('nav-report-sales-record');
if (navReportSalesRecord) {
    navReportSalesRecord.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportSalesRecord.classList.add('active');

        hideAllViews();
        const salesRecordView = document.getElementById('sales-record-view');
        if (salesRecordView) salesRecordView.style.display = 'flex';
        fetchSalesRecords();
    };
}

// --- End of Shift Navigation Add ---
const navReportEndShift = document.getElementById('nav-report-end-shift');
if (navReportEndShift) {
    navReportEndShift.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navReportEndShift.classList.add('active');

        hideAllViews();
        const endShiftView = document.getElementById('end-shift-view');
        if (endShiftView) endShiftView.style.display = 'flex';
        fetchEndOfShift();
    };
}

// --- Store Items Navigation Add ---
const navInvStoreItems = document.getElementById('nav-inv-store-items');
if (navInvStoreItems) {
    navInvStoreItems.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navInvStoreItems.classList.add('active');

        hideAllViews();
        const storeItemsView = document.getElementById('store-items-view');
        if (storeItemsView) storeItemsView.style.display = 'flex';
        fetchStoreItems();
    };
}

// --- Deliveries Navigation Add ---
const navInvDeliveries = document.getElementById('nav-inv-deliveries');
if (navInvDeliveries) {
    navInvDeliveries.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navInvDeliveries.classList.add('active');

        hideAllViews();
        const deliveriesView = document.getElementById('deliveries-view');
        if (deliveriesView) deliveriesView.style.display = 'flex';
        fetchDeliveries();
    };
}

// --- Shift Management Navigation ---
const navShiftXRead = document.getElementById('nav-shift-x-read');
if (navShiftXRead) {
    navShiftXRead.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navShiftXRead.classList.add('active');

        hideAllViews();
        const xReadView = document.getElementById('x-read-view');
        if (xReadView) xReadView.style.display = 'flex';
        fetchXRead();
    };
}

const navShiftZRead = document.getElementById('nav-shift-z-read');
if (navShiftZRead) {
    navShiftZRead.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navShiftZRead.classList.add('active');

        hideAllViews();
        const zReadView = document.getElementById('z-read-view');
        if (zReadView) zReadView.style.display = 'flex';
        fetchZRead();
    };
}

const navShiftFinancials = document.getElementById('nav-shift-financials');
if (navShiftFinancials) {
    navShiftFinancials.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navShiftFinancials.classList.add('active');

        hideAllViews();
        const finView = document.getElementById('shift-financials-view');
        if (finView) finView.style.display = 'flex';
        fetchShiftFinancials();
    };
}

// --- Compliance & AI Navigation ---
const navCompStaff = document.getElementById('nav-comp-staff');
if (navCompStaff) {
    navCompStaff.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navCompStaff.classList.add('active');

        hideAllViews();
        const v = document.getElementById('comp-staff-view');
        if (v) v.style.display = 'flex';
        fetchStaffCompliance();
    };
}

const navCompSafety = document.getElementById('nav-comp-safety');
if (navCompSafety) {
    navCompSafety.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navCompSafety.classList.add('active');

        hideAllViews();
        const v = document.getElementById('comp-safety-view');
        if (v) v.style.display = 'flex';
        fetchSafetyIncidents();
    };
}

const navCompCctv = document.getElementById('nav-comp-cctv');
if (navCompCctv) {
    navCompCctv.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navCompCctv.classList.add('active');

        hideAllViews();
        const v = document.getElementById('comp-cctv-view');
        if (v) v.style.display = 'flex';
        fetchAiCctv();
    };
}

const navCompFlow = document.getElementById('nav-comp-flow');
if (navCompFlow) {
    navCompFlow.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navCompFlow.classList.add('active');

        hideAllViews();
        const v = document.getElementById('comp-flow-view');
        if (v) v.style.display = 'flex';
        fetchVehicleFlow();
    };
}

// --- Fleet Loyalty Navigation Add ---
const navFleetLoyalty = document.getElementById('nav-fleet-loyalty');
if (navFleetLoyalty) {
    navFleetLoyalty.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navFleetLoyalty.classList.add('active');

        hideAllViews();
        const v = document.getElementById('fleet-loyalty-view');
        if (v) v.style.display = 'flex';
        fetchLoyaltyAccounts();
    };
}

const navFleetLoyaltyTrx = document.getElementById('nav-fleet-loyalty-trx');
if (navFleetLoyaltyTrx) {
    navFleetLoyaltyTrx.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');
        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navFleetLoyaltyTrx.classList.add('active');

        hideAllViews();
        const v = document.getElementById('fleet-loyalty-trx-view');
        if (v) v.style.display = 'flex';
        fetchLoyaltyTransactions();
    };
}


function hideAllViews() {
    document.getElementById('dashboard-view').style.display = 'none';
    const pos = document.getElementById('dashboard-pos');
    if (pos) pos.style.display = 'none';
    document.getElementById('transactions-view').style.display = 'none';
    document.getElementById('attendants-view').style.display = 'none';
    document.getElementById('reports-view').style.display = 'none';

    const viewIds = [
        'tax-report-view', 'settings-view', 'reconciliation-view',
        'fuel-levels-view', 'pump-analysis-view', 'pump-nozzle-sales-view',
        'price-history-view', 'promo-report-view', 'periodic-sales-view',
        'sales-record-view', 'end-shift-view', 'store-items-view', 'deliveries-view',
        'x-read-view', 'z-read-view', 'shift-financials-view',
        'comp-staff-view', 'comp-safety-view', 'comp-cctv-view', 'comp-flow-view',
        'fleet-customer-view', 'fleet-vehicle-view', 'fleet-driver-view', 'fleet-manager-orders-view',
        'fleet-loyalty-view', 'fleet-loyalty-trx-view'
    ];

    viewIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

// --- Promo/Discount Report Fetch ---
const API_PROMO_REPORT_URL = 'http://localhost:3000/api/reports/promo-usage';

async function fetchPromoReport() {
    try {
        const response = await fetch(API_PROMO_REPORT_URL);
        const data = await response.json();
        const tbody = document.getElementById('promo-report-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No promotional data available.</td></tr>';
            return;
        }

        let overallDiscount = 0;
        let overallRevenue = 0;

        data.forEach(item => {
            overallDiscount += item.totalDiscount;
            overallRevenue += item.totalRevenue;

            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
                <td style="font-weight: 600; color: var(--accent-blue);"><i class="fa-solid fa-tag" style="margin-right: 6px;"></i> ${item.promoCode}</td>
                <td>${item.usesToday}</td>
                <td>${item.totalUses}</td>
                <td>$${item.totalRevenue.toFixed(2)}</td>
                <td style="font-weight: bold; color: var(--status-warning);">-$${item.totalDiscount.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);
        });

        // Add a total row at the bottom
        const totalTr = document.createElement('tr');
        totalTr.style.borderTop = '2px solid var(--text-main)';
        totalTr.style.fontWeight = '700';
        totalTr.innerHTML = `
            <td colspan="3">TOTAL IMPACT</td>
            <td>$${overallRevenue.toFixed(2)}</td>
            <td style="color: var(--status-warning);">-$${overallDiscount.toFixed(2)}</td>
        `;
        tbody.appendChild(totalTr);

    } catch (err) {
        console.error('Error fetching promo report:', err);
    }
}

// --- Tank Reconciliation Navigation Add ---
const navInvRecon = document.getElementById('nav-inv-reconciliation');
if (navInvRecon) {
    navInvRecon.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navInvRecon.classList.add('active');

        hideAllViews();

        const reconView = document.getElementById('reconciliation-view');
        if (reconView) reconView.style.display = 'flex';

        fetchReconciliation();
    };
}

// --- Live Fuel Levels Navigation Add ---
const navInvFuelLevels = document.getElementById('nav-inv-fuel-levels');
if (navInvFuelLevels) {
    navInvFuelLevels.onclick = (e) => {
        if (e) e.preventDefault();
        document.getElementById('nav-dashboard').classList.remove('active');
        document.getElementById('nav-transactions').classList.remove('active');
        document.getElementById('nav-attendants').classList.remove('active');
        document.getElementById('nav-settings').classList.remove('active');

        document.querySelectorAll('.nav-dropdown-item').forEach(el => el.classList.remove('active'));
        navInvFuelLevels.classList.add('active');

        hideAllViews();

        const fuelLevelsView = document.getElementById('fuel-levels-view');
        if (fuelLevelsView) fuelLevelsView.style.display = 'flex';

        startFuelLevelSimulation();
    };
}

// --- Backend Integration ---
const API_BASE_URL = 'http://localhost:3000/api/transactions';

async function fetchTransactions() {
    try {
        const response = await fetch(API_BASE_URL);
        const data = await response.json();
        const tbody = document.getElementById('trx-table-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="padding: 16px; text-align: center; color: var(--text-muted);">No transactions found.</td></tr>';
            return;
        }

        // Output sorting by newest first
        [...data].reverse().forEach(t => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
            const timeFormatted = new Date(t.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            tr.innerHTML = `
                <td>${t.trxId}</td>
                <td>${timeFormatted}</td>
                <td>Pump ${t.pumpId}</td>
                <td><span class="fuel-type">${t.fuelType}</span></td>
                <td>${t.volume.toFixed(2)} Vol</td>
                <td style="font-weight: bold;">$${t.total.toFixed(2)}</td>
                <td>${t.method}</td>
                <td>${t.taxRate ? (t.taxRate * 100).toFixed(0) + '%' : '8%'}</td>
                <td>${t.attendant || 'Unknown'}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching transactions:', err);
        const tbody = document.getElementById('trx-table-body');
        if (tbody) tbody.innerHTML = '<tr><td colspan="8" style="padding: 16px; text-align: center; color: var(--status-danger);">Failed to load transactions. Is the backend running?</td></tr>';
    }
}

// --- Fuel Summary Report Integration ---
const API_REPORTS_URL = 'http://localhost:3000/api/reports/fuel-summary';

async function fetchFuelSummary() {
    try {
        const response = await fetch(API_REPORTS_URL);
        const data = await response.json();
        const tbody = document.getElementById('fuel-summary-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="padding: 16px; text-align: center; color: var(--text-muted);">No sales data available yet.</td></tr>';
            return;
        }

        let totalOverallVolume = 0;
        let totalOverallSales = 0;

        data.forEach(item => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td><span class="fuel-type">${item.fuelType}</span></td>
                <td>${item.totalVolume.toFixed(2)}</td>
                <td style="font-weight: bold;">$${item.totalSales.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);

            totalOverallVolume += item.totalVolume;
            totalOverallSales += item.totalSales;
        });

        // Add a total row at the bottom
        const totalTr = document.createElement('tr');
        totalTr.style.borderTop = '2px solid var(--text-main)';
        totalTr.style.fontWeight = '700';
        totalTr.innerHTML = `
            <td>TOTALS</td>
            <td>${totalOverallVolume.toFixed(2)}</td>
            <td>$${totalOverallSales.toFixed(2)}</td>
        `;
        tbody.appendChild(totalTr);

    } catch (err) {
        console.error('Error fetching fuel summary:', err);
        const tbody = document.getElementById('fuel-summary-body');
        if (tbody) tbody.innerHTML = '<tr><td colspan="3" style="padding: 16px; text-align: center; color: var(--status-danger);">Failed to load fuel summary. Is the backend running?</td></tr>';
    }
}

// --- Pump Analysis Report Integration ---
const API_PUMP_REPORT_URL = 'http://localhost:3000/api/reports/pump-analysis';

async function fetchPumpAnalysis() {
    try {
        const filterSelect = document.getElementById('pump-filter-select');
        const filterStr = filterSelect ? filterSelect.value : 'daily';

        const response = await fetch(`${API_PUMP_REPORT_URL}?filter=${filterStr}`);
        const data = await response.json();
        const tbody = document.getElementById('pump-analysis-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No pump data available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
            tr.innerHTML = `
                <td>Pump ${item.pumpId}</td>
                <td>${item.startTotalizer.toFixed(2)}</td>
                <td>${item.endTotalizer.toFixed(2)}</td>
                <td>${item.totalVolume.toFixed(2)}</td>
                <td style="font-weight: bold;">$${item.totalSales.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching pump analysis:', err);
    }
}

const pumpFilterSelect = document.getElementById('pump-filter-select');
if (pumpFilterSelect) {
    pumpFilterSelect.addEventListener('change', fetchPumpAnalysis);
}

// --- Pump/Nozzle Sales Data Fetch ---
const API_PUMP_NOZZLE_URL = 'http://localhost:3000/api/reports/pump-nozzle-sales';

async function fetchPumpNozzleSales() {
    try {
        const response = await fetch(API_PUMP_NOZZLE_URL);
        const data = await response.json();
        const tbody = document.getElementById('pump-nozzle-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No nozzle data available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
                <td style="font-weight: 600;">Pump ${item.pumpId}</td>
                <td><i class="fa-solid fa-gas-pump" style="color: var(--text-muted); margin-right: 6px;"></i> Nozzle ${item.nozzleId}</td>
                <td><span class="fuel-type">${item.fuelType}</span></td>
                <td>${item.transactionCount}</td>
                <td>${item.totalVolume.toFixed(2)}</td>
                <td style="font-weight: bold; color: var(--accent-primary);">$${item.totalSales.toFixed(2)}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching pump nozzle sales:', err);
    }
}

// --- Price Change History Fetch ---
const API_PRICE_HISTORY_URL = 'http://localhost:3000/api/reports/price-history';

async function fetchPriceHistory() {
    try {
        const response = await fetch(API_PRICE_HISTORY_URL);
        const data = await response.json();
        const tbody = document.getElementById('price-history-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No price history available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            const timeObj = new Date(item.time);
            const dateStr = timeObj.toLocaleDateString();
            const timeStr = timeObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            tr.innerHTML = `
                <td>${dateStr} ${timeStr}</td>
                <td><span class="fuel-type">${item.fuelType}</span></td>
                <td style="color: var(--text-muted); text-decoration: line-through;">$${item.oldPrice.toFixed(2)}</td>
                <td style="font-weight: bold; color: var(--accent-primary);">$${item.newPrice.toFixed(2)}</td>
                <td><i class="fa-regular fa-user" style="margin-right: 4px;"></i> ${item.changedBy}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching price history:', err);
    }
}
// --- New Features Data Fetching ---

async function fetchSalesRecords() {
    try {
        const response = await fetch('http://localhost:3000/api/reports/sales-record');
        const data = await response.json();
        const tbody = document.getElementById('sales-record-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No sales records available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
    < td > ${item.date}</td >
                <td>$${item.fuelSales.toFixed(2)}</td>
                <td>$${item.storeSales.toFixed(2)}</td>
                <td style="color: var(--status-warning);">$${item.taxes.toFixed(2)}</td>
                <td style="font-weight: bold; color: var(--accent-primary);">$${item.total.toFixed(2)}</td>
`;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching sales records:', err);
    }
}

async function fetchEndOfShift() {
    try {
        const response = await fetch('http://localhost:3000/api/reports/end-of-shift');
        const data = await response.json();
        const tbody = document.getElementById('end-shift-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="padding: 16px; text-align: center; color: var(--text-muted);">No end of shift reports available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
    < td style = "font-weight: 600;" > ${item.shiftId}</td >
                <td>${item.date}</td>
                <td>${item.attendant}</td>
                <td>$${item.expectedCash.toFixed(2)}</td>
                <td>$${item.actualCash.toFixed(2)}</td>
                <td style="font-weight: bold; color: ${item.variance < 0 ? 'var(--status-danger)' : 'var(--status-success)'};">$${item.variance.toFixed(2)}</td>
                <td style="color: var(--text-muted); font-size: 0.9em;">${item.notes}</td>
`;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching end of shift reports:', err);
    }
}

async function fetchStoreItems() {
    try {
        const response = await fetch('http://localhost:3000/api/inventory/store-items');
        const data = await response.json();
        const tbody = document.getElementById('store-items-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No store items available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
    < td > #${item.id}</td >
                <td style="font-weight: 600;">${item.name}</td>
                <td><span class="fuel-type">${item.category}</span></td>
                <td>$${item.price.toFixed(2)}</td>
                <td style="font-weight: bold; color: ${item.stock < 50 ? 'var(--status-warning)' : 'var(--accent-primary)'};">${item.stock} Units</td>
`;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching store items:', err);
    }
}

async function fetchDeliveries() {
    try {
        const response = await fetch('http://localhost:3000/api/inventory/deliveries');
        const data = await response.json();
        const tbody = document.getElementById('deliveries-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No deliveries available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--panel-border)';
            tr.innerHTML = `
    < td > DELV - ${item.id}</td >
                <td>${item.date}</td>
                <td style="font-weight: 600;">${item.supplier}</td>
                <td><span class="fuel-type">${item.fuelType}</span></td>
                <td><i class="fa-solid fa-truck-droplet" style="color: var(--text-muted); margin-right: 6px;"></i> ${item.volume} Gal</td>
                <td style="color: var(--text-muted);">${item.bol}</td>
`;
            tbody.appendChild(tr);
        });

    } catch (err) {
        console.error('Error fetching fuel deliveries data:', err);
    }
}

// --- Shift Management Rendering Logic ---

function renderShiftReport(prefix, data) {
    // Top summary
    const revEl = document.getElementById(`${prefix}-total-revenue`);
    if (revEl) revEl.textContent = `$${data.totalRevenue.toFixed(2)}`;

    const vatEl = document.getElementById(`${prefix}-total-vat`);
    if (vatEl) vatEl.textContent = `$${data.totalVat.toFixed(2)}`;

    const fuelRevEl = document.getElementById(`${prefix}-fuel-revenue`);
    if (fuelRevEl) fuelRevEl.textContent = `$${data.fuelRevenue.toFixed(2)}`;

    const addRevEl = document.getElementById(`${prefix}-additions-revenue`);
    if (addRevEl) addRevEl.textContent = `$${data.additionsRevenue.toFixed(2)}`;

    // Fuel Grades Table
    const fgBody = document.getElementById(`${prefix}-fuel-grades-body`);
    if (fgBody) {
        fgBody.innerHTML = '';
        data.fuelGrades.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.grade}</td><td>${item.volume.toFixed(2)} Gal</td><td>$${item.sales.toFixed(2)}</td>`;
            fgBody.appendChild(tr);
        });
    }

    // Additions Table
    const addBody = document.getElementById(`${prefix}-additions-body`);
    if (addBody) {
        addBody.innerHTML = '';
        data.additions.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.category}</td><td>${item.quantity}</td><td>$${item.sales.toFixed(2)}</td>`;
            addBody.appendChild(tr);
        });
    }

    // Tank Remains Table
    const tankBody = document.getElementById(`${prefix}-tank-remains-body`);
    if (tankBody) {
        tankBody.innerHTML = '';
        data.tankRemains.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.tank}</td><td>${item.remainingVol.toFixed(2)} Gal</td>`;
            tankBody.appendChild(tr);
        });
    }

    // Payment Types Table
    const ptBody = document.getElementById(`${prefix}-payment-types-body`);
    if (ptBody) {
        ptBody.innerHTML = '';
        data.paymentTypes.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.type}</td><td>${item.count}</td><td>$${item.amount.toFixed(2)}</td>`;
            ptBody.appendChild(tr);
        });
    }

    // Attendant Transactions Table
    const attBody = document.getElementById(`${prefix}-attendants-body`);
    if (attBody) {
        attBody.innerHTML = '';
        data.attendants.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${item.name}</td><td>${item.transactions}</td><td>$${item.revenue.toFixed(2)}</td>`;
            attBody.appendChild(tr);
        });
    }
}

async function fetchXRead() {
    try {
        const res = await fetch('http://localhost:3000/api/shifts/x-read');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        renderShiftReport('x', data);
    } catch (e) {
        console.error('Failed fetching X Read', e);
    }
}

async function fetchZRead() {
    try {
        const res = await fetch('http://localhost:3000/api/shifts/z-read');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();

        // Update Z Read specific timestamp if exists
        const timestampEl = document.getElementById('z-read-timestamp');
        if (timestampEl && data.closedAt) {
            timestampEl.textContent = `Shift Closed: ${new Date(data.closedAt).toLocaleString()}`;
        }

        renderShiftReport('z', data);
    } catch (e) {
        console.error('Failed fetching Z Read', e);
    }
}

async function fetchShiftFinancials() {
    try {
        const res = await fetch('http://localhost:3000/api/shifts/financials');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();

        // Summary Cards
        const cashCollEl = document.getElementById('fin-cash-collected');
        if (cashCollEl) cashCollEl.textContent = `$${data.totalCashCollected.toFixed(2)}`;

        const expCashEl = document.getElementById('fin-expected-cash');
        if (expCashEl) expCashEl.textContent = `$${data.totalExpectedCash.toFixed(2)}`;

        const countCashEl = document.getElementById('fin-counted-cash');
        if (countCashEl) countCashEl.textContent = `$${data.totalCashCounted.toFixed(2)}`;

        const diffEl = document.getElementById('fin-difference');
        if (diffEl) {
            diffEl.textContent = `$${data.difference.toFixed(2)}`;
            diffEl.style.color = data.difference >= 0 ? 'var(--status-success)' : 'var(--status-danger)';
        }

        // Revenue Breakdown
        const revBody = document.getElementById('fin-revenue-breakdown-body');
        if (revBody) {
            revBody.innerHTML = `
                <tr><td>Card Transactions</td><td>$${data.totalCardTransactions.toFixed(2)}</td></tr>
                <tr><td>Mobile Money</td><td>$${data.totalMobileMoney.toFixed(2)}</td></tr>
                <tr><td>Fuel Card Sales</td><td>$${data.totalFuelCardSales.toFixed(2)}</td></tr>
            `;
        }

        // Payouts
        const payoutBody = document.getElementById('fin-payouts-body');
        if (payoutBody) {
            payoutBody.innerHTML = '';
            let totalPayouts = 0;
            data.payouts.forEach(item => {
                totalPayouts += item.amount;
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${item.description}</td><td>$${item.amount.toFixed(2)}</td>`;
                payoutBody.appendChild(tr);
            });
            const tot = document.createElement('tr');
            tot.innerHTML = `<td><strong>Total Expenses</strong></td><td><strong>$${totalPayouts.toFixed(2)}</strong></td>`;
            tot.style.borderTop = '1px solid var(--panel-border)';
            payoutBody.appendChild(tot);
        }

        // Safe Drops
        const dropBody = document.getElementById('fin-safe-drops-body');
        if (dropBody) {
            dropBody.innerHTML = '';
            let totalDrops = 0;
            data.safeDrops.forEach(item => {
                totalDrops += item.amount;
                const tr = document.createElement('tr');
                tr.innerHTML = `<td>${item.time}</td><td>$${item.amount.toFixed(2)}</td>`;
                dropBody.appendChild(tr);
            });
            const tot = document.createElement('tr');
            tot.innerHTML = `<td><strong>Total Drops</strong></td><td><strong>$${totalDrops.toFixed(2)}</strong></td>`;
            tot.style.borderTop = '1px solid var(--panel-border)';
            dropBody.appendChild(tot);
        }

    } catch (e) {
        console.error('Failed fetching Shift Financials', e);
    }
}

function printReport(type) {
    alert(`Printing ${type.toUpperCase()} Report...`);
    // Connect to receipt printer API here
}

// --- Tank Reconciliation Integration ---
const API_RECON_URL = 'http://localhost:3000/api/inventory/reconciliation';

async function fetchReconciliation() {
    try {
        const response = await fetch(API_RECON_URL);
        const data = await response.json();
        const tbody = document.getElementById('reconciliation-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No tank data available.</td></tr>';
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
            // Variance highlighting
            let varianceColor = 'var(--text-main)';
            if (item.variance > 0) varianceColor = 'var(--status-danger)';
            if (item.variance < 0) varianceColor = 'var(--status-warning)';
            if (item.variance === 0) varianceColor = 'var(--status-success)';

            tr.innerHTML = `
    < td > <span class="fuel-type">${item.fuelType}</span></td >
                <td>${item.capacity.toFixed(2)}</td>
                <td>${item.startVolume.toFixed(2)}</td>
                <td>${item.pumpOutputVolume.toFixed(2)}</td>
                <td>${item.expectedVolume.toFixed(2)}</td>
                <td style="font-weight: bold; color: ${varianceColor};">${item.variance.toFixed(2)}</td>
`;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching reconciliation:', err);
    }
}

const refreshReconBtn = document.getElementById('refresh-recon-btn');
if (refreshReconBtn) {
    refreshReconBtn.onclick = fetchReconciliation;
}

// --- Compliance and AI Fetch Logic ---

async function fetchStaffCompliance() {
    try {
        const res = await fetch('http://localhost:3000/api/compliance/staff');
        if (!res.ok) throw new Error('Network error');
        const data = await res.json();

        const tbody = document.getElementById('comp-staff-body');
        if (tbody) {
            tbody.innerHTML = '';
            data.forEach(item => {
                const tr = document.createElement('tr');
                const uniColor = item.uniform ? 'var(--status-success)' : 'var(--status-danger)';
                const shoeColor = item.shoes ? 'var(--status-success)' : 'var(--status-danger)';
                const healthColor = item.healthCleared ? 'var(--status-success)' : 'var(--status-danger)';

                tr.innerHTML = `
                    <td>${item.name}</td>
                    <td>${item.role}</td>
                    <td style="color:${uniColor}; font-weight:bold;">${item.uniform ? 'Yes' : 'No'}</td>
                    <td style="color:${shoeColor}; font-weight:bold;">${item.shoes ? 'Yes' : 'No'}</td>
                    <td style="color:${healthColor}; font-weight:bold;">${item.healthCleared ? 'Cleared' : 'Flagged'}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (e) { console.error('Error fetch staff comp', e); }
}

async function fetchSafetyIncidents() {
    try {
        const res = await fetch('http://localhost:3000/api/compliance/safety');
        if (!res.ok) throw new Error('Network error');
        const data = await res.json();

        const faEl = document.getElementById('comp-safety-fire-alarms');
        if (faEl) {
            faEl.textContent = data.fireAlarmsSystem;
            faEl.style.color = data.fireAlarmsSystem === 'Normal' ? 'var(--status-success)' : 'var(--status-danger)';
        }

        const detEl = document.getElementById('comp-safety-detectors');
        if (detEl) {
            detEl.textContent = data.smokeDetectors;
            detEl.style.color = data.smokeDetectors === 'Active' ? 'var(--status-success)' : 'var(--status-warning)';
        }

        const tbody = document.getElementById('comp-safety-violations-body');
        if (tbody) {
            tbody.innerHTML = '';
            data.violations.forEach(v => {
                const tr = document.createElement('tr');
                const sevColor = v.severity === 'High' ? 'var(--status-danger)' : (v.severity === 'Medium' ? 'var(--status-warning)' : 'var(--status-info)');
                tr.innerHTML = `
                    <td>${v.time}</td>
                    <td>${v.type}</td>
                    <td>${v.details}</td>
                    <td style="color:${sevColor}; font-weight:bold;">${v.severity}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (e) { console.error('Error fetch safety inc', e); }
}

async function fetchAiCctv() {
    try {
        const res = await fetch('http://localhost:3000/api/ai/cctv');
        if (!res.ok) throw new Error('Network error');
        const data = await res.json();

        const tbody = document.getElementById('comp-cctv-body');
        if (tbody) {
            tbody.innerHTML = '';
            data.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${item.time}</td>
                    <td>${item.camera}</td>
                    <td>${item.activity}</td>
                    <td>${item.confidence}%</td>
                    <td><span style="background:var(--accent-secondary); padding:4px 8px; border-radius:4px; font-size:12px;">${item.actionTaken}</span></td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (e) { console.error('Error fetch cctv', e); }
}

async function fetchVehicleFlow() {
    try {
        const res = await fetch('http://localhost:3000/api/ai/vehicle-flow');
        if (!res.ok) throw new Error('Network error');
        const data = await res.json();

        const avgEl = document.getElementById('flow-avg-time');
        if (avgEl) avgEl.textContent = `${data.avgServiceTimeMins} min`;

        const gainEl = document.getElementById('flow-gain');
        if (gainEl) gainEl.textContent = `${data.efficiencyGainPercent > 0 ? '+' : ''}${data.efficiencyGainPercent}%`;

        const qEl = document.getElementById('flow-queue');
        if (qEl) qEl.textContent = `${data.currentQueueLength} vehicles`;

        const tbody = document.getElementById('comp-flow-suggestions-body');
        if (tbody) {
            tbody.innerHTML = '';
            data.suggestions.forEach(s => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>Pump ${s.pump}</td>
                    <td>${s.status}</td>
                    <td style="color:var(--accent-primary); font-style:italic;">${s.recommendation}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (e) { console.error('Error fetch flow', e); }
}

// --- Fuel Level Simulation ---
let fuelSimInterval = null;
function startFuelLevelSimulation() {
    if (fuelSimInterval) clearInterval(fuelSimInterval);

    const dieselState = {
        volume: 8500,
        maxCapacity: 12000,
        waterHeight: 1.5,
        temp: 70.2,
        density: 830
    };

    const unleadedState = {
        volume: 10200,
        maxCapacity: 14000,
        waterHeight: 0.5,
        temp: 68.5,
        density: 740
    };

    function updateTanks() {
        // Random fluctuation to simulate dispensing/temperature change
        dieselState.volume -= Math.random() * 5;
        dieselState.temp += (Math.random() - 0.5) * 0.1;

        unleadedState.volume -= Math.random() * 8;
        unleadedState.temp += (Math.random() - 0.5) * 0.1;

        // Calc percentages
        const dieselFillPct = Math.max(0, (dieselState.volume / dieselState.maxCapacity) * 100);
        const dieselUllagePct = 100 - dieselFillPct;
        const dieselHeightInches = (dieselFillPct * 0.85).toFixed(1); // mock factor

        const unleadedFillPct = Math.max(0, (unleadedState.volume / unleadedState.maxCapacity) * 100);
        const unleadedUllagePct = 100 - unleadedFillPct;
        const unleadedHeightInches = (unleadedFillPct * 0.9).toFixed(1);

        // Update DOM Diesel
        const dsFill = document.getElementById('diesel-fuel-fill');
        if (dsFill) dsFill.style.height = `${dieselFillPct.toFixed(1)}% `;
        const dsVol = document.getElementById('diesel-volume');
        if (dsVol) dsVol.textContent = `${Math.round(dieselState.volume).toLocaleString()} Gal`;
        const dsUllage = document.getElementById('diesel-ullage');
        if (dsUllage) dsUllage.textContent = `${dieselUllagePct.toFixed(1)}% `;
        const dsHeight = document.getElementById('diesel-height');
        if (dsHeight) dsHeight.textContent = `${dieselHeightInches} in `;
        const dsTemp = document.getElementById('diesel-temp');
        if (dsTemp) dsTemp.textContent = `${dieselState.temp.toFixed(1)} °F`;

        // Update DOM Unleaded
        const ulFill = document.getElementById('unleaded-fuel-fill');
        if (ulFill) ulFill.style.height = `${unleadedFillPct.toFixed(1)}% `;
        const ulVol = document.getElementById('unleaded-volume');
        if (ulVol) ulVol.textContent = `${Math.round(unleadedState.volume).toLocaleString()} Gal`;
        const ulUllage = document.getElementById('unleaded-ullage');
        if (ulUllage) ulUllage.textContent = `${unleadedUllagePct.toFixed(1)}% `;
        const ulHeight = document.getElementById('unleaded-height');
        if (ulHeight) ulHeight.textContent = `${unleadedHeightInches} in `;
        const ulTemp = document.getElementById('unleaded-temp');
        if (ulTemp) ulTemp.textContent = `${unleadedState.temp.toFixed(1)} °F`;
    }

    updateTanks(); // initial call
    fuelSimInterval = setInterval(updateTanks, 3000); // 3 seconds updates
}

// --- Tax Summary Report Integration ---
const API_TAX_REPORTS_URL = 'http://localhost:3000/api/reports/tax-summary';

async function fetchTaxSummary() {
    try {
        const response = await fetch(API_TAX_REPORTS_URL);
        const data = await response.json();
        const tbody = document.getElementById('tax-summary-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (!data || data.taxableSales === 0) {
            tbody.innerHTML = '<tr><td colspan="2" style="padding: 16px; text-align: center; color: var(--text-muted);">No tax data available yet.</td></tr>';
            return;
        }

        const metrics = [
            { label: 'Calculated Taxable Sales Amount', value: data.taxableSales },
            { label: 'Period Tax Collected (Dynamic Settings Rate)', value: data.taxCollected, bold: true, highlight: 'var(--status-warning)' }
        ];

        metrics.forEach(item => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
    < td > ${item.label}</td >
        <td style="font-weight: ${item.bold ? '700' : '400'}; color: ${item.highlight || 'inherit'};">$${item.value.toFixed(2)}</td>
`;
            tbody.appendChild(tr);
        });

        // Add a total row at the bottom
        const totalTr = document.createElement('tr');
        totalTr.style.borderTop = '2px solid var(--text-main)';
        totalTr.style.fontWeight = '700';
        totalTr.innerHTML = `
    < td > TOTAL GROSS REVENUE</td >
        <td>$${data.totalRevenue.toFixed(2)}</td>
`;
        tbody.appendChild(totalTr);

    } catch (err) {
        console.error('Error fetching tax summary:', err);
        const tbody = document.getElementById('tax-summary-body');
        if (tbody) tbody.innerHTML = '<tr><td colspan="2" style="padding: 16px; text-align: center; color: var(--status-danger);">Failed to load tax summary. Is the backend running?</td></tr>';
    }
}

// --- Attendants Management Integration ---
const API_USERS_URL = 'http://localhost:3000/api/users';

async function fetchAttendants() {
    try {
        const response = await fetch(API_USERS_URL);
        const users = await response.json();

        // Filter out only attendants for this view if needed, or show everyone.
        // Let's show all users but highlight their roles.
        const tbody = document.getElementById('attendants-table-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="padding: 16px; text-align: center; color: var(--text-muted);">No attendants found.</td></tr>';
            return;
        }

        users.forEach(u => {
            const tr = document.createElement('tr');
            const roleColor = u.role === 'Manager' ? 'var(--accent-primary)' : 'var(--text-main)';

            tr.innerHTML = `
    < td > ${u.id}</td >
                <td style="font-weight: 500;">${Math.random() > 0.5 ? '<i class="fa-solid fa-user" style="color: var(--text-muted); margin-right: 8px;"></i>' : '<i class="fa-solid fa-circle-user" style="color: var(--text-muted); margin-right: 8px;"></i>'}${u.name}</td>
                <td>
                    <span style="color: ${roleColor}; font-weight: 600;">${u.role || 'Unknown'}</span>
                </td>
                <td style="font-family: monospace;">${u.rfid || '<span style="color: var(--status-warning);">Unassigned</span>'}</td>
`;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching attendants:', err);
        const tbody = document.getElementById('attendants-table-body');
        if (tbody) tbody.innerHTML = '<tr><td colspan="4" style="padding: 16px; text-align: center; color: var(--status-danger);">Failed to load attendants. API offline.</td></tr>';
    }
}

// Add Attendant Logic
const addAttendantBtn = document.getElementById('add-attendant-btn');
const addAttendantPanel = document.getElementById('add-attendant-panel');
const cancelAttendantBtn = document.getElementById('cancel-attendant-btn');
const saveAttendantBtn = document.getElementById('save-attendant-btn');

if (addAttendantBtn) {
    addAttendantBtn.onclick = () => {
        addAttendantPanel.style.display = 'flex';
        document.getElementById('new-attendant-name').value = '';
        document.getElementById('new-attendant-rfid').value = '';
        document.getElementById('new-attendant-name').focus();
    };
}

if (cancelAttendantBtn) {
    cancelAttendantBtn.onclick = () => {
        addAttendantPanel.style.display = 'none';
    };
}

if (saveAttendantBtn) {
    saveAttendantBtn.onclick = async () => {
        const name = document.getElementById('new-attendant-name').value.trim();
        const rfid = document.getElementById('new-attendant-rfid').value.trim();

        if (!name || !rfid) {
            alert('Please provide both a Name and an RFID number.');
            return;
        }

        const newUser = {
            name: name,
            role: 'Attendant',
            rfid: rfid
        };

        try {
            const response = await fetch(API_USERS_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            });

            if (response.ok) {
                alert(`Successfully added ${name} !`);
                addAttendantPanel.style.display = 'none';
                fetchAttendants(); // Refresh list
            } else {
                alert('Failed to save attendant.');
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

// --- Dynamic Settings and Global Tax Integration ---
const API_SETTINGS_URL = 'http://localhost:3000/api/settings';
let currentGlobalTaxRate = 0.08; // fallback to 8%

async function fetchGlobalSettings() {
    try {
        const res = await fetch(API_SETTINGS_URL);
        const data = await res.json();
        if (data.taxRate !== undefined) {
            currentGlobalTaxRate = data.taxRate;

            // Populate value to specific UI components
            const taxRateInput = document.getElementById('setting-tax-rate');
            if (taxRateInput) taxRateInput.value = (currentGlobalTaxRate * 100).toFixed(2);

            const posTaxLabel = document.getElementById('pos-tax-label');
            if (posTaxLabel) posTaxLabel.textContent = (currentGlobalTaxRate * 100).toFixed(0);
        }
    } catch (err) {
        console.error("Failed to fetch settings", err);
    }
}

const saveSettingsBtn = document.getElementById('save-settings-btn');
if (saveSettingsBtn) {
    saveSettingsBtn.onclick = async () => {
        const inputVal = parseFloat(document.getElementById('setting-tax-rate').value);
        if (isNaN(inputVal) || inputVal < 0) {
            alert("Please enter a valid positive tax percentage.");
            return;
        }

        try {
            const res = await fetch(`${API_SETTINGS_URL}/tax-rate`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ taxRate: inputVal / 100 })
            });
            if (res.ok) {
                alert(`Tax Rate successfully updated to ${inputVal}%!`);
                fetchGlobalSettings(); // refresh state
            } else {
                alert("Failed to save settings.");
            }
        } catch (err) {
            console.error(err);
            alert("Error connecting to settings backend API.");
        }
    };
}

// Require initialization pull
fetchGlobalSettings();


// Data State
const FUEL_PRICE = 3.49;
const pumps = [
    { id: 1, status: 'available', volume: 0.00, amount: 0.00, fuelType: 'Regular 87' },
    { id: 2, status: 'dispensing', volume: 12.45, amount: 12.45 * 3.49, fuelType: 'Premium 93' },
    { id: 3, status: 'unpaid', volume: 15.00, amount: 15.00 * 3.49, fuelType: 'Regular 87' },
    { id: 4, status: 'offline', volume: 0.00, amount: 0.00, fuelType: 'Diesel' },
    { id: 5, status: 'dispensing', volume: 5.20, amount: 5.20 * 3.49, fuelType: 'Regular 87' },
    { id: 6, status: 'available', volume: 0.00, amount: 0.00, fuelType: 'Premium 93' },
];

let selectedPumpId = null;
const transactions = [];

// Render Pumps
function renderPumps() {
    const grid = document.getElementById('pump-grid');
    if (!grid) return;

    grid.innerHTML = '';

    pumps.forEach(pump => {
        const card = document.createElement('div');
        card.className = `pump-card glass-panel status-${pump.status} ${selectedPumpId === pump.id ? 'selected' : ''}`;
        card.onclick = () => selectPump(pump.id);

        let statusIcon = 'fa-check-circle';
        let statusText = 'Available';

        if (pump.status === 'dispensing') {
            statusIcon = 'fa-spinner fa-spin';
            statusText = 'Dispensing';
        } else if (pump.status === 'offline') {
            statusIcon = 'fa-triangle-exclamation';
            statusText = 'Offline';
        } else if (pump.status === 'unpaid') {
            statusIcon = 'fa-cash-register';
            statusText = 'Unpaid';
        }

        card.innerHTML = `
            <div class="pump-header">
                <div class="pump-number">
                    <i class="fa-solid fa-gas-pump"></i> ${pump.id}
                </div>
                <div class="pump-status">
                    <i class="fa-solid ${statusIcon}"></i> ${statusText}
                </div>
            </div>
            
            <div class="pump-details">
                <div class="detail-row">
                    <span class="detail-label">Fuel Type</span>
                    <span class="fuel-type">${pump.status === 'available' ? '--' : pump.fuelType}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Volume (Gal)</span>
                    <span class="detail-value">${pump.volume.toFixed(2)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Sale ($)</span>
                    <span class="detail-value large">$${pump.amount.toFixed(2)}</span>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });

    updateHeaderStats();
}

function selectPump(id) {
    selectedPumpId = id;
    renderPumps();
    updatePOSPanel();
}

function updateHeaderStats() {
    // Dynamic update of active/offline badges from state
    const activeCount = pumps.filter(p => p.status === 'dispensing').length;

    const headerRight = document.querySelector('.header-right');
    if (!headerRight) return;

    let html = `
        <div class="stat-badge overview">
            <i class="fa-solid fa-droplet"></i>
            <span>Active: ${activeCount}/${pumps.length}</span>
        </div>
    `;

    const offlinePumps = pumps.filter(p => p.status === 'offline');
    if (offlinePumps.length > 0) {
        html += `
            <div class="stat-badge warning">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <span>Pump ${offlinePumps[0].id} Offline</span>
            </div>
        `;
    }
    headerRight.innerHTML = html;
}

function updatePOSPanel() {
    const termId = document.querySelector('.term-id');
    const posCart = document.getElementById('pos-cart');
    const posSubtotal = document.getElementById('pos-subtotal');
    const posTax = document.getElementById('pos-tax');
    const posTotal = document.getElementById('pos-total');

    if (!selectedPumpId) {
        termId.textContent = 'T-01';
        posCart.innerHTML = '<div class="empty-cart-msg">Select a specific transaction or pump.</div>';
        posSubtotal.textContent = '$0.00';
        posTax.textContent = '$0.00';
        posTotal.textContent = '$0.00';
        return;
    }

    const pump = pumps.find(p => p.id === selectedPumpId);
    termId.textContent = `Pump ${pump.id}`;

    if (pump.status === 'available' || pump.status === 'offline') {
        posCart.innerHTML = '<div class="empty-cart-msg">No active transaction for this pump.</div>';
        posSubtotal.textContent = '$0.00';
        posTax.textContent = '$0.00';
        posTotal.textContent = '$0.00';
        return;
    }

    // Calculate totals using global configuration
    const subtotal = pump.amount;
    const tax = subtotal * currentGlobalTaxRate;
    const total = subtotal + tax;

    let checkoutTaxLabel = document.getElementById('pos-tax-label');
    if (checkoutTaxLabel) checkoutTaxLabel.textContent = (currentGlobalTaxRate * 100).toFixed(0);

    const statusLabel = pump.status === 'dispensing' ? '<span style="color: var(--accent-blue); font-size: 12px; font-weight: bold; background: rgba(47,129,247,0.15); padding: 2px 6px; border-radius: 4px; margin-left: 8px;">DISPENSING</span>' : '';

    posCart.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.05); padding: 16px; border-radius: 8px; border: 1px solid var(--panel-border);">
            <div>
                <div style="font-weight: 600; font-size: 16px; display: flex; align-items: center;">
                    ${pump.fuelType} ${statusLabel}
                </div>
                <div style="color: var(--text-muted); font-size: 13px; margin-top: 4px;">${pump.volume.toFixed(2)} Vol @ $3.49/vol</div>
            </div>
            <div style="font-weight: 600; font-size: 16px;">
                $${subtotal.toFixed(2)}
            </div>
        </div>
    `;

    posSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    posTax.textContent = `$${tax.toFixed(2)}`;
    posTotal.textContent = `$${total.toFixed(2)}`;
}

// Payment Handlers
document.querySelector('.cash-btn').onclick = () => processPayment('Cash');
document.querySelector('.card-btn').onclick = () => processPayment('Card');
const rfidBtn = document.querySelector('.rfid-btn');
if (rfidBtn) {
    rfidBtn.onclick = () => processPayment('RFID');
}

function processPayment(method) {
    if (!selectedPumpId) return;

    const pumpIndex = pumps.findIndex(p => p.id === selectedPumpId);
    if (pumpIndex === -1) return;

    const pump = pumps[pumpIndex];

    if (pump.status !== 'unpaid' && pump.status !== 'dispensing') {
        alert('No payable transaction on this pump.');
        return;
    }

    const appliedTaxAmount = pump.amount * currentGlobalTaxRate;
    const total = pump.amount + appliedTaxAmount;

    // Optional: RFID validation via backend API
    if (method === 'RFID') {
        const rfidInput = prompt("Please scan Attendant RFID (or enter manually for testing, e.g., '000111222'):");
        if (!rfidInput) return; // Cancelled

        // Check backend for this RFID
        fetch('http://localhost:3000/api/users')
            .then(res => res.json())
            .then(users => {
                const attendant = users.find(u => u.rfid === rfidInput && u.role === 'Attendant');

                if (!attendant) {
                    alert('Access Denied: Invalid RFID or User is not an Attendant.');
                    return;
                }

                alert(`Attendant Authenticated: ${attendant.name}`);
                submitTransaction(pump, pumpIndex, total, method, attendant.name);
            })
            .catch(err => {
                console.error("Failed to query users from API:", err);
                alert('Warning: Users API offline. Falling back to local RFID validation failed.');
            });
    } else {
        submitTransaction(pump, pumpIndex, total, method, 'Unknown');
    }
}

function submitTransaction(pump, pumpIndex, total, method, attendantName) {
    // Determine explicitly what tax math was used to ensure the history record maintains persistence
    const calculatedTaxAmount = pump.amount * currentGlobalTaxRate;

    // Create transaction payload
    const transactionData = {
        pumpId: pump.id,
        fuelType: pump.fuelType,
        volume: pump.volume,
        amount: pump.amount,
        taxAmount: calculatedTaxAmount,
        taxRate: currentGlobalTaxRate,
        total: total,
        method: method,
        attendant: attendantName // Added attendant name to the API payload
    };

    // Send to backend API
    fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactionData)
    })
        .then(res => res.json())
        .then(data => {
            alert(`Payment of $${total.toFixed(2)} processed via ${method} for Pump ${pump.id}!\nTransaction ID: ${data.trxId}`);
        })
        .catch(err => {
            console.error('API Error:', err);
            alert(`Warning: Server error or offline. Processed locally.`);
        });

    // Save locally
    transactions.push({
        id: 'TRX-' + Math.floor(Math.random() * 100000),
        pumpId: pump.id,
        fuelType: pump.fuelType,
        volume: pump.volume,
        amount: pump.amount,
        total: total,
        method: method,
        attendant: attendantName,
        time: new Date()
    });

    // Reset pump
    pumps[pumpIndex] = {
        ...pump,
        status: 'available',
        volume: 0.00,
        amount: 0.00
    };

    selectedPumpId = null;
    renderPumps();
    updatePOSPanel();
}

// Dispensing Simulation Loop
setInterval(() => {
    let needsRender = false;

    pumps.forEach(pump => {
        if (pump.status === 'dispensing') {
            const flowRate = 0.1 + (Math.random() * 0.4);
            pump.volume += flowRate;
            pump.amount = pump.volume * FUEL_PRICE;

            if (pump.volume > 15 + (Math.random() * 10)) {
                pump.status = 'unpaid';
            }

            needsRender = true;
        } else if (pump.status === 'available') {
            if (Math.random() < 0.02) {
                pump.status = 'dispensing';
                pump.fuelType = Math.random() > 0.5 ? 'Regular 87' : 'Premium 93';
                pump.volume = 0;
                pump.amount = 0;
                needsRender = true;
            }
        }
    });

    if (needsRender) {
        renderPumps();
        if (selectedPumpId) updatePOSPanel();
    }
}, 1000);

// Initial render
renderPumps();

// --- Fleet & Customer Fetch Logic ---

async function fetchCustomers() {
    try {
        const response = await fetch('http://localhost:3000/api/fleet/customers');
        const data = await response.json();
        const tbody = document.getElementById('fleet-customer-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="padding: 16px; text-align: center; color: var(--text-muted);">No customers found.</td></tr>';
            return;
        }

        data.forEach(c => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${c.id}</td>
                <td>${c.fullName || c.tradingName || 'N/A'}</td>
                <td>${c.email || 'N/A'}</td>
                <td>$${(c.creditLimit || 0).toFixed(2)}</td>
                <td><span style="background: ${c.status === 'Active' ? 'var(--status-success)' : 'var(--status-warning)'}; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${c.status || 'Active'}</span></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching customers:', err);
    }
}

// Add Customer Logic
const addCustomerBtn = document.getElementById('add-customer-btn');
const addCustomerPanel = document.getElementById('add-customer-panel');
const cancelCustomerBtn = document.getElementById('cancel-customer-btn');
const saveCustomerBtn = document.getElementById('save-customer-btn');

if (addCustomerBtn) {
    addCustomerBtn.onclick = () => {
        addCustomerPanel.style.display = 'flex';
        // Clear all fields
        document.getElementById('new-customer-siteid').value = '';
        document.getElementById('new-customer-id').value = '';
        document.getElementById('new-customer-fullname').value = '';
        document.getElementById('new-customer-tradingname').value = '';
        document.getElementById('new-customer-compregnum').value = '';
        document.getElementById('new-customer-vat').value = '';
        document.getElementById('new-customer-email').value = '';
        document.getElementById('new-customer-phone').value = '';
        document.getElementById('new-customer-creditlimit').value = '';
        document.getElementById('new-customer-regdate').value = new Date().toISOString().split('T')[0];
        document.getElementById('new-customer-status').value = 'Active';
        document.getElementById('new-customer-address').value = '';
        document.getElementById('new-customer-siteid').focus();
    };
}

if (cancelCustomerBtn) {
    cancelCustomerBtn.onclick = () => {
        addCustomerPanel.style.display = 'none';
    };
}

if (saveCustomerBtn) {
    saveCustomerBtn.onclick = async () => {
        const payload = {
            siteId: document.getElementById('new-customer-siteid').value.trim(),
            customerId: document.getElementById('new-customer-id').value.trim(),
            fullName: document.getElementById('new-customer-fullname').value.trim(),
            tradingName: document.getElementById('new-customer-tradingname').value.trim(),
            companyRegNum: document.getElementById('new-customer-compregnum').value.trim(),
            vatNum: document.getElementById('new-customer-vat').value.trim(),
            email: document.getElementById('new-customer-email').value.trim(),
            phone: document.getElementById('new-customer-phone').value.trim(),
            creditLimit: parseFloat(document.getElementById('new-customer-creditlimit').value) || 0,
            regDate: document.getElementById('new-customer-regdate').value,
            status: document.getElementById('new-customer-status').value,
            address: document.getElementById('new-customer-address').value.trim()
        };

        if (!payload.fullName) {
            alert('Full Name is required.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/fleet/customers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Customer successfully added!');
                addCustomerPanel.style.display = 'none';
                fetchCustomers();
            } else {
                const err = await response.json();
                alert(`Failed to save customer: ${err.message || 'Unknown error'}`);
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

// --- Fleet Vehicle Logic ---

async function fetchVehicles() {
    try {
        const response = await fetch('http://localhost:3000/api/fleet/vehicles');
        const data = await response.json();
        const tbody = document.getElementById('fleet-vehicle-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No vehicles found.</td></tr>';
            return;
        }

        data.forEach(v => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${v.vehicleId || v.id}</td>
                <td>${v.customerId || 'N/A'}</td>
                <td>${v.registrationNumber || v.plate}</td>
                <td>${v.makeModel || 'N/A'}</td>
                <td>${v.fuelTypePref || 'Any'}</td>
                <td><span style="font-family: monospace;">${v.rfidTagId || 'None'}</span></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching vehicles:', err);
    }
}

// Add Vehicle Logic
const addVehicleBtn = document.getElementById('add-vehicle-btn');
const addVehiclePanel = document.getElementById('add-vehicle-panel');
const cancelVehicleBtn = document.getElementById('cancel-vehicle-btn');
const saveVehicleBtn = document.getElementById('save-vehicle-btn');

if (addVehicleBtn) {
    addVehicleBtn.onclick = () => {
        addVehiclePanel.style.display = 'flex';
        document.getElementById('new-vehicle-id').value = '';
        document.getElementById('new-vehicle-customer').value = '';
        document.getElementById('new-vehicle-plate').value = '';
        document.getElementById('new-vehicle-model').value = '';
        document.getElementById('new-vehicle-fueltype').value = 'Any';
        document.getElementById('new-vehicle-rfid').value = '';
        document.getElementById('new-vehicle-id').focus();
    };
}

if (cancelVehicleBtn) {
    cancelVehicleBtn.onclick = () => {
        addVehiclePanel.style.display = 'none';
    };
}

if (saveVehicleBtn) {
    saveVehicleBtn.onclick = async () => {
        const payload = {
            vehicleId: document.getElementById('new-vehicle-id').value.trim(),
            customerId: document.getElementById('new-vehicle-customer').value.trim(),
            registrationNumber: document.getElementById('new-vehicle-plate').value.trim(),
            makeModel: document.getElementById('new-vehicle-model').value.trim(),
            fuelTypePref: document.getElementById('new-vehicle-fueltype').value,
            rfidTagId: document.getElementById('new-vehicle-rfid').value.trim()
        };

        if (!payload.registrationNumber || !payload.customerId) {
            alert('Registration Number and Customer ID are required.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/fleet/vehicles', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Vehicle successfully added!');
                addVehiclePanel.style.display = 'none';
                fetchVehicles();
            } else {
                const err = await response.json();
                alert(`Failed to save vehicle: ${err.message || 'Unknown error'}`);
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

// --- Fleet Loyalty Logic ---

async function fetchLoyaltyAccounts() {
    try {
        const response = await fetch('http://localhost:3000/api/fleet/loyalty');
        const data = await response.json();
        const tbody = document.getElementById('fleet-loyalty-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No loyalty accounts found.</td></tr>';
            return;
        }

        data.forEach(acc => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${acc.accountId || acc.id}</td>
                <td>${acc.customerId || 'N/A'}</td>
                <td style="font-weight: bold; color: var(--accent-secondary);">$${(acc.balance || 0).toFixed(2)}</td>
                <td><i class="fa-solid fa-star" style="color: gold; margin-right:4px;"></i>${Math.floor(acc.points) || 0}</td>
                <td><span style="background: var(--btn-primary); padding: 4px 8px; border-radius: 4px; font-size: 12px; color:#fff;">${acc.tierLevel || 'Bronze'}</span></td>
                <td>${acc.lastTopUp || 'N/A'}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching loyalty accounts:', err);
    }
}

// Add Loyalty Account Logic
const addLoyaltyAccBtn = document.getElementById('add-loyalty-acc-btn');
const addLoyaltyAccPanel = document.getElementById('add-loyalty-acc-panel');
const cancelLoyaltyAccBtn = document.getElementById('cancel-loyalty-acc-btn');
const saveLoyaltyAccBtn = document.getElementById('save-loyalty-acc-btn');

if (addLoyaltyAccBtn) {
    addLoyaltyAccBtn.onclick = () => {
        addLoyaltyAccPanel.style.display = 'flex';
        document.getElementById('new-loyalty-id').value = '';
        document.getElementById('new-loyalty-customer').value = '';
        document.getElementById('new-loyalty-balance').value = '';
        document.getElementById('new-loyalty-points').value = '';
        document.getElementById('new-loyalty-tier').value = 'Bronze';
        document.getElementById('new-loyalty-topup').value = new Date().toISOString().split('T')[0];
    };
}

if (cancelLoyaltyAccBtn) {
    cancelLoyaltyAccBtn.onclick = () => {
        addLoyaltyAccPanel.style.display = 'none';
    };
}

if (saveLoyaltyAccBtn) {
    saveLoyaltyAccBtn.onclick = async () => {
        const payload = {
            accountId: document.getElementById('new-loyalty-id').value.trim(),
            customerId: document.getElementById('new-loyalty-customer').value.trim(),
            balance: parseFloat(document.getElementById('new-loyalty-balance').value) || 0,
            points: parseInt(document.getElementById('new-loyalty-points').value) || 0,
            tierLevel: document.getElementById('new-loyalty-tier').value,
            lastTopUp: document.getElementById('new-loyalty-topup').value
        };

        if (!payload.customerId) {
            alert('Customer ID is required.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/fleet/loyalty', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Loyalty Account successfully added!');
                addLoyaltyAccPanel.style.display = 'none';
                fetchLoyaltyAccounts();
            } else {
                const err = await response.json();
                alert(`Failed to save account: ${err.message || 'Unknown error'}`);
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

async function fetchLoyaltyTransactions() {
    try {
        const response = await fetch('http://localhost:3000/api/fleet/loyalty/transactions');
        const data = await response.json();
        const tbody = document.getElementById('fleet-loyalty-trx-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="padding: 16px; text-align: center; color: var(--text-muted);">No transactions found.</td></tr>';
            return;
        }

        data.forEach(trx => {
            const tr = document.createElement('tr');
            let amtStr = trx.amount ? `$${trx.amount.toFixed(2)}` : '-';
            let ptsStr = trx.points ? (trx.points > 0 ? `+${trx.points}` : trx.points) : '-';

            let ptsColor = trx.points > 0 ? 'var(--status-success)' : (trx.points < 0 ? 'var(--status-danger)' : 'inherit');

            tr.innerHTML = `
                <td>${trx.trxId || trx.id}</td>
                <td>${trx.accountId || 'N/A'}</td>
                <td><span style="background:var(--panel-border); padding:2px 6px; border-radius:4px; font-size:12px;">${trx.type || 'Event'}</span></td>
                <td>${amtStr}</td>
                <td style="font-weight:bold; color:${ptsColor};">${ptsStr}</td>
                <td>${new Date(trx.date).toLocaleString()}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching loyalty transactions:', err);
    }
}

// Add Loyalty Transaction Logic
const addLoyaltyTrxBtn = document.getElementById('add-loyalty-trx-btn');
const addLoyaltyTrxPanel = document.getElementById('add-loyalty-trx-panel');
const cancelLoyaltyTrxBtn = document.getElementById('cancel-loyalty-trx-btn');
const saveLoyaltyTrxBtn = document.getElementById('save-loyalty-trx-btn');

if (addLoyaltyTrxBtn) {
    addLoyaltyTrxBtn.onclick = () => {
        addLoyaltyTrxPanel.style.display = 'flex';
        document.getElementById('new-trx-account').value = '';
        document.getElementById('new-trx-type').value = 'TopUp';
        document.getElementById('new-trx-amount').value = '';
        document.getElementById('new-trx-points').value = '';
    };
}

if (cancelLoyaltyTrxBtn) {
    cancelLoyaltyTrxBtn.onclick = () => {
        addLoyaltyTrxPanel.style.display = 'none';
    };
}

if (saveLoyaltyTrxBtn) {
    saveLoyaltyTrxBtn.onclick = async () => {
        const payload = {
            accountId: document.getElementById('new-trx-account').value.trim(),
            type: document.getElementById('new-trx-type').value,
            amount: parseFloat(document.getElementById('new-trx-amount').value) || 0,
            points: parseInt(document.getElementById('new-trx-points').value) || 0,
            date: new Date().toISOString()
        };

        if (!payload.accountId) {
            alert('Account ID is required.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/fleet/loyalty/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert('Transaction successfully recorded!');
                addLoyaltyTrxPanel.style.display = 'none';
                fetchLoyaltyTransactions();
            } else {
                const err = await response.json();
                alert(`Failed to save transaction: ${err.message || 'Unknown error'}`);
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

let currentVerifyOrderId = null;

async function fetchManagerOrders() {
    try {
        const response = await fetch('http://localhost:3000/api/fleet/manager-orders');
        const data = await response.json();
        const tbody = document.getElementById('fleet-manager-orders-body');
        if (!tbody) return;

        tbody.innerHTML = '';
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" style="padding: 16px; text-align: center; color: var(--text-muted);">No manager orders found.</td></tr>';
            return;
        }

        data.forEach(order => {
            const tr = document.createElement('tr');

            let statusBadge = '';
            if (order.status === 'Pending') {
                statusBadge = '<span style="background: var(--status-warning); padding: 4px 8px; border-radius: 4px; font-size: 12px; color:#fff;">Pending</span>';
            } else if (order.status === 'Approved') {
                statusBadge = '<span style="background: var(--status-info); padding: 4px 8px; border-radius: 4px; font-size: 12px; color:#fff;">Approved</span>';
            } else if (order.status === 'Completed') {
                statusBadge = '<span style="background: var(--status-success); padding: 4px 8px; border-radius: 4px; font-size: 12px; color:#fff;">Completed</span>';
            } else {
                statusBadge = `<span style="background: var(--text-muted); padding: 4px 8px; border-radius: 4px; font-size: 12px; color:#fff;">${order.status}</span>`;
            }

            let actionBtn = '';
            if (order.status === 'Pending') {
                actionBtn = `<button class="qb-button" onclick="approveOrder(${order.id})" style="padding: 4px 12px; font-size: 12px;">Approve</button>`;
            } else if (order.status === 'Approved') {
                actionBtn = `<button class="qb-button secondary" onclick="openOtpVerification(${order.id})" style="padding: 4px 12px; font-size: 12px; background: var(--status-info); border-color: var(--status-info); color: white;">Verify OTP</button>`;
            } else {
                actionBtn = '-';
            }

            tr.innerHTML = `
                <td>${order.orderId}</td>
                <td>${order.customerId}</td>
                <td>${order.driverId}</td>
                <td>${order.vehicleId}</td>
                <td>${order.volumeLiters}</td>
                <td style="font-weight: bold;">$${order.totalCost.toFixed(2)}</td>
                <td>${statusBadge}</td>
                <td style="font-family: monospace; letter-spacing: 1px;">${order.otp ? '🔑 ' + order.otp : '-'}</td>
                <td>${actionBtn}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error('Error fetching manager orders:', err);
    }
}

async function approveOrder(orderId) {
    try {
        const response = await fetch(`http://localhost:3000/api/fleet/manager-orders/${orderId}/approve`, {
            method: 'POST'
        });

        const data = await response.json();

        if (response.ok) {
            alert(`Order Approved! The generated OTP is: ${data.otp}`);
            fetchManagerOrders(); // Refresh table
        } else {
            alert(`Failed to approve: ${data.message || 'Unknown error'}`);
        }
    } catch (err) {
        console.error('API Error:', err);
        alert('Error connecting to backend API.');
    }
}

function openOtpVerification(orderId) {
    currentVerifyOrderId = orderId;
    document.getElementById('verify-otp-input').value = '';
    document.getElementById('otp-validation-modal').style.display = 'flex';
}

const cancelOtpBtn = document.getElementById('cancel-otp-btn');
if (cancelOtpBtn) {
    cancelOtpBtn.onclick = () => {
        document.getElementById('otp-validation-modal').style.display = 'none';
        currentVerifyOrderId = null;
    };
}

const verifyOtpBtn = document.getElementById('verify-otp-btn');
if (verifyOtpBtn) {
    verifyOtpBtn.onclick = async () => {
        if (!currentVerifyOrderId) return;

        const otpVal = document.getElementById('verify-otp-input').value.trim();
        if (!otpVal) {
            alert('Please enter an OTP.');
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/fleet/manager-orders/${currentVerifyOrderId}/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ otp: otpVal })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Success! OTP Verified and order is now Completed.');
                document.getElementById('otp-validation-modal').style.display = 'none';
                currentVerifyOrderId = null;
                fetchManagerOrders(); // Refresh table
            } else {
                alert(`Verification failed: ${data.message || 'Invalid OTP'}`);
            }
        } catch (err) {
            console.error('API Error:', err);
            alert('Error connecting to backend API.');
        }
    };
}

async function fetchDrivers() {
    // To be implemented
}

// --- Safe Drop Logic ---
const safeDropBtn = document.getElementById('safe-drop-btn');
const safeDropModal = document.getElementById('safe-drop-modal');
const closeSafeDropX = document.getElementById('close-safe-drop-x');
const cancelSafeDropBtn = document.getElementById('cancel-safe-drop-btn');
const submitSafeDropBtn = document.getElementById('submit-safe-drop-btn');

function showSafeDropModal() {
    if (safeDropModal) {
        safeDropModal.style.display = 'flex';
        // Clear previous inputs
        document.getElementById('safe-drop-amount').value = '';
        document.getElementById('safe-drop-cashier').value = '';
        document.getElementById('safe-drop-notes').value = '';
    }
}

function hideSafeDropModal() {
    if (safeDropModal) safeDropModal.style.display = 'none';
}

if (safeDropBtn) safeDropBtn.addEventListener('click', showSafeDropModal);
if (closeSafeDropX) closeSafeDropX.addEventListener('click', hideSafeDropModal);
if (cancelSafeDropBtn) cancelSafeDropBtn.addEventListener('click', hideSafeDropModal);

if (submitSafeDropBtn) {
    submitSafeDropBtn.addEventListener('click', () => {
        const amount = document.getElementById('safe-drop-amount').value;
        const cashier = document.getElementById('safe-drop-cashier').value;
        const notes = document.getElementById('safe-drop-notes').value;

        if (!amount || amount <= 0) {
            alert('Please enter a valid drop amount.');
            return;
        }

        if (!cashier.trim()) {
            alert('Please enter cashier name or ID.');
            return;
        }

        // Normally we would POST this to the backend
        console.log('Safe Drop Submitted:', { amount, cashier, notes });
        alert(`Safe drop of $${amount} recorded successfully for cashier ${cashier}!`);

        hideSafeDropModal();
    });
}
