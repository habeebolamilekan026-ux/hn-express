/**
 * H&N LOGISTICS UNIFIED SYSTEM CONTROL MOTOR ENGINE
 * ZERO HARDCODED VALUES CONFIGURATION MATRIX ARCHITECTURE
 * ALL INTEGRATED FEATURES ENGAGED: RIDERS MANAGEMENT, REVENUE COUNTERS, PERSISTENCE
 */

const ibadanSectors = {
    "Akala Express": { distanceKM: 12.4 }, "Bodija": { distanceKM: 3.2 },
    "University of Ibadan": { distanceKM: 4.8 }, "Agbowo": { distanceKM: 4.1 },
    "Sango": { distanceKM: 2.5 }, "Mokola": { distanceKM: 1.2 },
    "Dugbe": { distanceKM: 0.0 }, "Challenge": { distanceKM: 8.5 },
    "Ring Road": { distanceKM: 6.1 }, "Jericho": { distanceKM: 3.9 },
    "Iyaganku": { distanceKM: 4.3 }, "Oluyole": { distanceKM: 7.8 },
    "Akobo": { distanceKM: 11.2 }, "Bashorun": { distanceKM: 7.1 },
    "Apata": { distanceKM: 14.5 }, "Ojo": { distanceKM: 16.2 }
};

const systemDefaults = {
    companyName: "H&N Logistics Delivery Express",
    companyTagline: "Reliable Pickup. Secure Delivery. On Time.",
    nigeriaOpsHotline: "+2349038973862",
    intlManagementHotline: "+601172262853",
    bankName: "OPay Digital Bank",
    accountName: "H&N LOGISTICS EXPRESS",
    accountNumber: "09139191459",
    paymentInstructions: "Please make an instant bank transfer payload deposit to the verified corporate OPay vault above to confirm dispatch tracking channels.",
    baseFare: 1000,
    perKmCharge: 200,
    minCharge: 1500,
    urgentUpcharge: 500,
    heavyUpcharge: 1000,
    adSilver: 3000,
    adGold: 8000,
    adPlatinum: 15000,
    footerText: "© 2026 H&N Logistics Delivery Express. Ibadan Corporate Network Operations Infrastructure Division."
};

let activeSystemSettings = {};

// CORE PERSISTENCE AND STATE READ SYSTEMS
document.addEventListener("DOMContentLoaded", () => {
    initializeSystemMemorySpace();
    populateSectorDropdownMatrices();
    renderSectorCards();
    cascadeLiveSettingsToUI();
});

function initializeSystemMemorySpace() {
    const memoryCheck = localStorage.getItem("HN_LOGISTICS_VAULT_CONFIG");
    if (!memoryCheck) {
        localStorage.setItem("HN_LOGISTICS_VAULT_CONFIG", JSON.stringify(systemDefaults));
        activeSystemSettings = { ...systemDefaults };
        appendAuditRecord("SYSTEM INITIALIZER", "ALL DATA FIELDS RESET TO FACTORY SPECIFICATION DIRECTORIES");
    } else {
        activeSystemSettings = JSON.parse(memoryCheck);
    }
    
    if (!localStorage.getItem("HN_AUDIT_LOGS")) {
        localStorage.setItem("HN_AUDIT_LOGS", JSON.stringify([]));
    }

    // STATE HANDLING FOR DYNAMIC WAYBILLS PERSISTENCE KEY
    if (!localStorage.getItem("HN_WAYBILL_REGISTRY")) {
        let initialStore = {
            "HNX-IBD-260619-J34R": {
                sender: "Ayo's Confectionery", origin: "Akobo", destination: "Mokola",
                item: "cake", status: "In Transit", rawAmount: 3000,
                distance: "10.0 KM", amount: "₦3,000", timestamp: new Date().toISOString()
            }
        };
        localStorage.setItem("HN_WAYBILL_REGISTRY", JSON.stringify(initialStore));
    }
}

function getWaybillRegistry() {
    return JSON.parse(localStorage.getItem("HN_WAYBILL_REGISTRY") || "{}");
}

function saveWaybillRegistry(registry) {
    localStorage.setItem("HN_WAYBILL_REGISTRY", JSON.stringify(registry));
}

function cascadeLiveSettingsToUI() {
    document.getElementById("navCompanyName").textContent = activeSystemSettings.companyName;
    document.getElementById("heroTitle").innerHTML = `${activeSystemSettings.companyName.split(" Delivery")[0]}<br><span>Secure Delivery.</span> On Time.`;
    document.getElementById("heroTagline").textContent = activeSystemSettings.companyTagline;
    document.getElementById("footerText").textContent = activeSystemSettings.footerText;

    document.getElementById("displayBankName").textContent = activeSystemSettings.bankName;
    document.getElementById("displayAccName").textContent = activeSystemSettings.accountName;
    document.getElementById("displayAccNumber").textContent = activeSystemSettings.accountNumber;
    document.getElementById("displayPaymentInstructions").textContent = activeSystemSettings.paymentInstructions;

    document.getElementById("cfgName").value = activeSystemSettings.companyName;
    document.getElementById("cfgTagline").value = activeSystemSettings.companyTagline;
    document.getElementById("cfgWaNgr").value = activeSystemSettings.nigeriaOpsHotline;
    document.getElementById("cfgIntlPhone").value = activeSystemSettings.intlManagementHotline;
    document.getElementById("cfgBankName").value = activeSystemSettings.bankName;
    document.getElementById("cfgAccName").value = activeSystemSettings.accountName;
    document.getElementById("cfgAccNumber").value = activeSystemSettings.accountNumber;
    document.getElementById("cfgPayInstructions").value = activeSystemSettings.paymentInstructions;
    document.getElementById("cfgBaseFare").value = activeSystemSettings.baseFare;
    document.getElementById("cfgPerKm").value = activeSystemSettings.perKmCharge;
    document.getElementById("cfgMinCharge").value = activeSystemSettings.minCharge;
    document.getElementById("cfgUrgentCharge").value = activeSystemSettings.urgentUpcharge;
    document.getElementById("cfgHeavyCharge").value = activeSystemSettings.heavyUpcharge;
    document.getElementById("cfgPriceSilver").value = activeSystemSettings.adSilver;
    document.getElementById("cfgPriceGold").value = activeSystemSettings.adGold;
    document.getElementById("cfgPricePlatinum").value = activeSystemSettings.adPlatinum;

    renderMarketplaceAdCards();
    renderAuditLogsTerminal();
    renderAdminLiveControlDashboard(); // Injecting dynamic active waybill panel cards
}

function showPage(pageId) {
    if (pageId === 'admin') {
        const challengeKey = prompt("🔒 Access Granted via Super-Admin Clearance Keys. Enter Token Key:");
        if (challengeKey !== "admin2026") {
            alert("❌ Operational Access Keys Denied. Access Violation Noted in System Logs.");
            appendAuditRecord("SECURITY BLOCK", "Unauthorized panel entry attempt blocked.");
            return;
        }
        appendAuditRecord("ADMIN LOGIN", "Super Admin successfully accessed system console from management terminal.");
    }
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");
    window.scrollTo(0, 0);
}

function lockAdminPanel() {
    appendAuditRecord("ADMIN LOGOUT", "Super Admin session terminated cleanly.");
    showPage('home');
}

function calculateEstimate() {
    const pickup = document.getElementById("pickupArea").value;
    const dropoff = document.getElementById("deliveryArea").value;
    const size = document.getElementById("packageSize").value;
    const extraStops = parseInt(document.getElementById("extraStops").value) || 0;
    const isUrgent = document.getElementById("isUrgent").checked;

    if (!pickup || !dropoff) return 0;

    const baseFare = parseFloat(activeSystemSettings.baseFare);
    const perKm = parseFloat(activeSystemSettings.perKmCharge);
    const minCharge = parseFloat(activeSystemSettings.minCharge);

    const dist1 = ibadanSectors[pickup].distanceKM;
    const dist2 = ibadanSectors[dropoff].distanceKM;
    let computedDistance = Math.abs(dist1 - dist2);
    if (computedDistance === 0) computedDistance = 2.5; 

    let computedBasePrice = baseFare + (computedDistance * perKm);
    if (computedBasePrice < minCharge) computedBasePrice = minCharge;

    let modificationUpcharges = 0;
    if (size === "Heavy") modificationUpcharges += parseFloat(activeSystemSettings.heavyUpcharge);
    modificationUpcharges += (extraStops * 300);
    if (isUrgent) modificationUpcharges += parseFloat(activeSystemSettings.urgentUpcharge);

    const ultimateGrandTotal = Math.round(computedBasePrice + modificationUpcharges);
    document.getElementById("livePriceDisplay").textContent = `₦${ultimateGrandTotal.toLocaleString()}`;

    return { ultimateGrandTotal, computedDistance };
}

function generateManifest(event) {
    event.preventDefault();
    const name = document.getElementById("senderName").value;
    const phone = document.getElementById("senderPhone").value;
    const pZone = document.getElementById("pickupArea").value;
    const pAddr = document.getElementById("pickupAddress").value;
    const dZone = document.getElementById("deliveryArea").value;
    const dAddr = document.getElementById("dropoffAddress").value;
    const item = document.getElementById("itemType").value;
    const date = document.getElementById("bookingDate").value;

    const { ultimateGrandTotal, computedDistance } = calculateEstimate();

    const dateStamp = date.replace(/-/g, '').slice(2);
    const tokenSecurityHash = Math.random().toString(36).substring(2, 6).toUpperCase();
    const uniqueWaybillID = `HNX-IBD-${dateStamp}-${tokenSecurityHash}`;

    let registry = getWaybillRegistry();
    registry[uniqueWaybillID] = {
        sender: name, origin: pZone, destination: dZone, item: item, status: "Pending",
        distance: `${computedDistance.toFixed(1)} KM`, rawAmount: ultimateGrandTotal, 
        amount: `₦${ultimateGrandTotal.toLocaleString()}`, timestamp: new Date().toISOString()
    };
    saveWaybillRegistry(registry);

    const textManifestString = 
        `*🛡️ ${activeSystemSettings.companyName.toUpperCase()} MANIFEST: ${uniqueWaybillID}*\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `👤 *MERCHANT SENDER:* ${name} (${phone})\n` +
        `📦 *CONSIGNMENT LOAD:* ${item}\n` +
        `📍 *PICKUP STRATUM:* ${pAddr}, ${pZone}\n` +
        `🏁 *TARGET DESTINATION:* ${dAddr}, ${dZone}\n` +
        `%F0%9F%9B%A3%EF%B8%8F *ROUTING RADIUS:* ${computedDistance.toFixed(1)} KM\n` +
        `💰 *TOTAL SHIPPING FEE:* ₦${ultimateGrandTotal.toLocaleString()}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━\n` +
        `💳 *${activeSystemSettings.bankName.toUpperCase()}:* ${activeSystemSettings.accountNumber}\n` +
        `👤 *ACCOUNT NAME:* ${activeSystemSettings.accountName}\n\n` +
        `_Please submit payment proof to track delivery pipelines._`;

    const dynamicTargetURL = `https://api.whatsapp.com/send?phone=${activeSystemSettings.nigeriaOpsHotline.replace(/\+/g, '')}&text=${encodeURIComponent(textManifestString)}`;

    document.getElementById("bookingOutput").innerHTML = `
        <div class="receipt-card">
            <div class="receipt-header"><h3>WAYBILL MANIFEST TICKET</h3><strong>${uniqueWaybillID}</strong></div>
            <p><strong>Merchant Signature:</strong> ${name}</p>
            <p><strong>Route Radius Matrix:</strong> ${computedDistance.toFixed(1)} KM</p>
            <p><strong>Calculated Cost Fee:</strong> ₦${ultimateGrandTotal.toLocaleString()}</p>
            <p><strong>Bank Destination Vault:</strong> ${activeSystemSettings.bankName}</p>
            <a href="${dynamicTargetURL}" target="_blank" class="receipt-wa-btn">🚀 Dispatch Waybill to WhatsApp</a>
        </div>
    `;
    appendAuditRecord("BOOKING MANIFEST", `Waybill generated: ${uniqueWaybillID} for ₦${ultimateGrandTotal}`);
    document.getElementById("bookingForm").reset();
    document.getElementById("livePriceDisplay").textContent = "₦0.00";
}

function commitAdminSettings() {
    activeSystemSettings.companyName = document.getElementById("cfgName").value;
    activeSystemSettings.companyTagline = document.getElementById("cfgTagline").value;
    activeSystemSettings.nigeriaOpsHotline = document.getElementById("cfgWaNgr").value;
    activeSystemSettings.intlManagementHotline = document.getElementById("cfgIntlPhone").value;
    activeSystemSettings.bankName = document.getElementById("cfgBankName").value;
    activeSystemSettings.accountName = document.getElementById("cfgAccName").value;
    activeSystemSettings.accountNumber = document.getElementById("cfgAccNumber").value;
    activeSystemSettings.paymentInstructions = document.getElementById("cfgPayInstructions").value;
    activeSystemSettings.baseFare = parseInt(document.getElementById("cfgBaseFare").value);
    activeSystemSettings.perKmCharge = parseInt(document.getElementById("cfgPerKm").value);
    activeSystemSettings.minCharge = parseInt(document.getElementById("cfgMinCharge").value);
    activeSystemSettings.urgentUpcharge = parseInt(document.getElementById("cfgUrgentCharge").value);
    activeSystemSettings.heavyUpcharge = parseInt(document.getElementById("cfgHeavyCharge").value);
    activeSystemSettings.adSilver = parseInt(document.getElementById("cfgPriceSilver").value);
    activeSystemSettings.adGold = parseInt(document.getElementById("cfgPriceGold").value);
    activeSystemSettings.adPlatinum = parseInt(document.getElementById("cfgPricePlatinum").value);

    localStorage.setItem("HN_LOGISTICS_VAULT_CONFIG", JSON.stringify(activeSystemSettings));
    appendAuditRecord("CONFIG UPDATE", `Parameters updated by Super Admin.`);
    
    cascadeLiveSettingsToUI();
    alert("💾 Settings saved successfully. Changes are now live across all system front-end nodes.");
}

function executeTracking() {
    const token = document.getElementById("trackingInput").value.trim().toUpperCase();
    const output = document.getElementById("trackingUIOutput"); 
    if (!output) return;

    let registry = getWaybillRegistry();

    if (!token || !registry[token]) { 
        output.innerHTML = `<p style="color:var(--brand-orange); margin-top:20px; text-align:center; font-weight:700;">Waybill execution token context not recognized across current local node clusters.</p>`; 
        return; 
    }

    const match = registry[token];

    let routePercentage = 0;
    let courierIcon = "📦";
    
    if (match.status === "Assigned") { routePercentage = 15; courierIcon = "🏍️"; }
    else if (match.status === "In Transit") { routePercentage = 55; courierIcon = "⚡"; }
    else if (match.status === "Delivered") { routePercentage = 100; courierIcon = "✅"; }

    output.innerHTML = `
        <div class="receipt-card" style="margin-top:25px; animation: smoothReveal 0.4s ease-out;">
            <div class="receipt-header">
                <h3>🛰️ LIVE TELEMETRY LOGISTICS GRIDS</h3>
                <strong style="color:var(--brand-orange);">${token}</strong>
            </div>
            
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:15px; font-size:0.85rem;">
                <div><span style="color:var(--text-muted)">Consignment Payload:</span> <strong style="color:white">${match.item}</strong></div>
                <div><span style="color:var(--text-muted)">Route Vectors:</span> <strong style="color:white">${match.origin} ➔ ${match.destination}</strong></div>
                <div><span style="color:var(--text-muted)">Calculated Distance:</span> <strong style="color:var(--brand-blue)">${match.distance}</strong></div>
                <div><span style="color:var(--text-muted)">Pipeline Status:</span> <span style="background:rgba(255,106,0,0.1); color:var(--brand-orange); padding:2px 8px; border-radius:4px; font-weight:800; font-size:0.75rem;">${match.status.toUpperCase()}</span></div>
            </div>

            <div class="live-map-grid-box">
                <div class="map-grid-mesh"></div>
                <div class="map-label-overlay">IBADAN ROUTE TRACE RADAR</div>
                <div class="transit-line-vector">
                    <div class="active-progress-fill" id="mapProgressBar" style="width: 0%;"></div>
                </div>
                <div class="moving-courier-token" id="mapCourierMarker" style="left: 10%;">${courierIcon}</div>
                <div class="map-coordinate-pin origin active-node-reached">
                    <div class="pin-node-core"></div><span class="pin-lbl">${match.origin}</span>
                </div>
                <div class="map-coordinate-pin destination ${match.status === 'Delivered' ? 'active-node-reached' : ''}">
                    <div class="pin-node-core"></div><span class="pin-lbl">${match.destination}</span>
                </div>
            </div>

            <p style="font-size:0.75rem; color:var(--text-muted); font-style:italic; text-align:center; margin-top:10px;">
                Telemetry tracker ticks automatically. Updates occur instantly when riders update system waybills.
            </p>
        </div>
    `;

    setTimeout(() => {
        const progressBar = document.getElementById("mapProgressBar");
        const courierMarker = document.getElementById("mapCourierMarker");
        if(progressBar) progressBar.style.width = `${routePercentage}%`;
        if(courierMarker) courierMarker.style.left = `${10 + (routePercentage * 0.8)}%`;
    }, 100);
}

// ==========================================================================
// NEW SYSTEM UPGRADES: ANALYTICS METRICS & ACTIVE RIDER TELEMETRY SWITCHBOARD
// ==========================================================================

function updateWaybillStatus(token, newStatus) {
    let registry = getWaybillRegistry();
    if (registry[token]) {
        registry[token].status = newStatus;
        saveWaybillRegistry(registry);
        appendAuditRecord("WAYBILL MODIFICATION", `${token} pipeline advanced to status [${newStatus}]`);
        renderAdminLiveControlDashboard();
    }
}

function renderAdminLiveControlDashboard() {
    let registry = getWaybillRegistry();
    let totalRevenue = 0;
    let pendingCount = 0;
    let activeTransitCount = 0;
    let completedCount = 0;

    let tableRowsHTML = "";

    Object.keys(registry).forEach(token => {
        const data = registry[token];
        
        // Calculate dynamic analytic indices
        if (data.status === "Delivered") {
            totalRevenue += Number(data.rawAmount || 0);
            completedCount++;
        } else if (data.status === "Pending") {
            pendingCount++;
        } else {
            activeTransitCount++;
        }

        // Render interactive row buttons dynamically based on lifecycle states
        let actionControls = "";
        if (data.status === "Pending") {
            actionControls = `<button onclick="updateWaybillStatus('${token}', 'Assigned')" style="background:var(--brand-blue); color:white; padding:4px 8px; border:none; border-radius:4px; font-size:0.75rem; font-weight:700; cursor:pointer;">Assign Rider</button>`;
        } else if (data.status === "Assigned") {
            actionControls = `<button onclick="updateWaybillStatus('${token}', 'In Transit')" style="background:var(--brand-orange); color:white; padding:4px 8px; border:none; border-radius:4px; font-size:0.75rem; font-weight:700; cursor:pointer;">Dispatch Transit</button>`;
        } else if (data.status === "In Transit") {
            actionControls = `<button onclick="updateWaybillStatus('${token}', 'Delivered')" style="background:var(--neon-green); color:black; padding:4px 8px; border:none; border-radius:4px; font-size:0.75rem; font-weight:700; cursor:pointer;">Complete Delivery</button>`;
        } else {
            actionControls = `<span style="color:var(--text-muted); font-size:0.75rem;">📦 Pipeline Archived</span>`;
        }

        tableRowsHTML += `
            <div style="display:grid; grid-template-columns: 1.5fr 1fr 1fr 1fr 1.2fr; gap:10px; padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.03); align-items:center; font-size:0.8rem;">
                <span style="font-weight:700; color:var(--brand-orange); font-family:monospace;">${token}</span>
                <span>${data.item}</span>
                <span>${data.origin}➔${data.destination}</span>
                <span style="font-weight:700; color:white;">${data.status.toUpperCase()}</span>
                <div>${actionControls}</div>
            </div>
        `;
    });

    // Create the dynamic dashboard section
    const targetSelectorId = "adminLiveControlSection";
    let targetContainer = document.getElementById(targetSelectorId);
    
    if (!targetContainer) {
        targetContainer = document.createElement("div");
        targetContainer.id = targetSelectorId;
        targetContainer.className = "admin-settings-section";
        
        const adminPageCard = document.querySelector(".admin-panel-card");
        if (adminPageCard) {
            adminPageCard.insertBefore(targetContainer, adminPageCard.querySelector(".btn-save-settings"));
        }
    }

    targetContainer.innerHTML = `
        <h3 style="color:white; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom:8px; margin-bottom:15px;">📊 Dynamic Network Control & System Analytics</h3>
        
        <!-- TELEMETRY HIGHLIGHT CARDS -->
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin-bottom:25px;">
            <div style="background:#01040a; padding:12px; border-radius:6px; border:1px solid var(--cyber-border); text-align:center;">
                <div style="font-size:0.7rem; color:var(--text-muted)">TOTAL SECURED REVENUE</div>
                <div style="font-size:1.2rem; font-weight:800; color:var(--neon-green)">₦${totalRevenue.toLocaleString()}</div>
            </div>
            <div style="background:#01040a; padding:12px; border-radius:6px; border:1px solid var(--cyber-border); text-align:center;">
                <div style="font-size:0.7rem; color:var(--text-muted)">PENDING VERIFICATION</div>
                <div style="font-size:1.2rem; font-weight:800; color:white">${pendingCount}</div>
            </div>
            <div style="background:#01040a; padding:12px; border-radius:6px; border:1px solid var(--cyber-border); text-align:center;">
                <div style="font-size:0.7rem; color:var(--text-muted)">ACTIVE IN TRANSIT</div>
                <div style="font-size:1.2rem; font-weight:800; color:var(--brand-orange)">${activeTransitCount}</div>
            </div>
            <div style="background:#01040a; padding:12px; border-radius:6px; border:1px solid var(--cyber-border); text-align:center;">
                <div style="font-size:0.7rem; color:var(--text-muted)">ARCHIVED COMPLETED</div>
                <div style="font-size:1.2rem; font-weight:800; color:var(--brand-blue)">${completedCount}</div>
            </div>
        </div>

        <h3 style="margin-top:20px;">🏍️ Dispatch Telemetry Pipelines Management</h3>
        <div style="background:#01040a; padding:15px; border-radius:6px; border:1px solid rgba(255,255,255,0.05);">
            <div style="display:grid; grid-template-columns: 1.5fr 1fr 1fr 1fr 1.2fr; gap:10px; font-weight:800; font-size:0.75rem; color:var(--text-muted); border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:8px; margin-bottom:5px;">
                <span>WAYBILL TOKEN</span><span>LOAD</span><span>VECTORS</span><span>STATUS</span><span>CONTROL ACTION</span>
            </div>
            ${tableRowsHTML || '<div style="color:var(--text-muted); font-size:0.8rem; text-align:center; padding:15px 0;">No packages present inside active runtime memory.</div>'}
        </div>
    `;
}

function appendAuditRecord(actionType, summary) {
    const logs = JSON.parse(localStorage.getItem("HN_AUDIT_LOGS") || "[]");
    const stampedDate = new Date().toISOString().replace('T', ' ').substring(0, 19);
    logs.unshift(`[${stampedDate}] TYPE: ${actionType} | DETAILS: ${summary}`);
    localStorage.setItem("HN_AUDIT_LOGS", JSON.stringify(logs));
}

function renderAuditLogsTerminal() {
    const logBox = document.getElementById("auditLogOutput");
    const dataLogs = JSON.parse(localStorage.getItem("HN_AUDIT_LOGS") || "[]");
    if (logBox) logBox.innerHTML = dataLogs.map(l => `<div>${l}</div>`).join('');
}

function renderMarketplaceAdCards() {
    const container = document.getElementById("adPlansContainer");
    if (!container) return;
    container.innerHTML = `
        <div class="ad-card silver">
            <h3>SILVER PLAN</h3>
            <div class="price">₦${parseInt(activeSystemSettings.adSilver).toLocaleString()} <span>/ Mo</span></div>
            <ul><li>Featured Store Listing</li><li>WhatsApp Link Widget</li></ul>
        </div>
        <div class="ad-card gold featured">
            <div class="badge">MOST POPULAR</div>
            <h3>GOLD PLAN</h3>
            <div class="price">₦${parseInt(activeSystemSettings.adGold).toLocaleString()} <span>/ Mo</span></div>
            <ul><li>Homepage Featured Grid</li><li>Verified Gold Account Badge</li><li>Priority Logistics Tier</li></ul>
        </div>
        <div class="ad-card platinum">
            <h3>PLATINUM PLAN</h3>
            <div class="price">₦${parseInt(activeSystemSettings.adPlatinum).toLocaleString()} <span>/ Mo</span></div>
            <ul><li>Master Banner Position</li><li>Priority Multi-Category Exposure</li><li>Analytics Stream Dashboard</li></ul>
        </div>
    `;
}

function populateSectorDropdownMatrices() {
    const p = document.getElementById("pickupArea"); const d = document.getElementById("deliveryArea");
    if(!p || !d) return; p.innerHTML = '<option value="" disabled selected>Select Origin</option>'; d.innerHTML = '<option value="" disabled selected>Select Destination</option>';
    Object.keys(ibadanSectors).forEach(s => { p.add(new Option(s, s)); d.add(new Option(s, s)); });
}

function renderSectorCards() {
    const list = document.getElementById("zonesList"); if(list) list.innerHTML = Object.keys(ibadanSectors).map(z => `<div class="zone-card"><strong>${z}</strong><span class="zone-tag">Active</span></div>`).join('');
}