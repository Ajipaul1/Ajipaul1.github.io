(function(){
    // 1. Operational Pipeline Interactive Payloads
    var payloads = {
        '1': {
            title: '01 • B2B Quote & Trade Order Ingestion',
            code: '{\n  "event": "order.approved",\n  "customer": "Southern Cross Fabrication Pty Ltd",\n  "abn": "48 123 456 789 (Verified Active ABR)",\n  "tradeCredit": "Approved (30 Days EOM)",\n  "items": 4,\n  "subtotal": "AU$14,850.00",\n  "gst10": "AU$1,485.00",\n  "total": "AU$16,335.00",\n  "routing": "Auto-Dispatched to MRP & BOM Engine"\n}'
        },
        '2': {
            title: '02 • Automated BOM & MRP Allocation',
            code: '{\n  "workOrder": "WO-2026-089",\n  "assembly": "Heavy-Duty Hydraulic Conveyor Unit",\n  "bomRevision": "v3.2 (Approved)",\n  "stockAllocated": "92% Parts In-Stock (Sydney Hub)",\n  "autoPO": "PO-9912 Sent to BlueScope Steel for 4x Beams",\n  "estimatedCompletion": "4 Business Days",\n  "wipLedger": "Allocated to the cloud Database"\n}'
        },
        '3': {
            title: '03 • Barcode WMS Pick & Serial Tracking',
            code: '{\n  "wmsStation": "Bay 4 • Aisle 12 (Brisbane DC)",\n  "scannerId": "RF-Terminal-08",\n  "operator": "Sarah M.",\n  "action": "Scan Verified • Lot #AU-26-8841",\n  "status": "Pick Confirmed (100% Accuracy)",\n  "inventorySync": "Live Deduction across All 4 Depots",\n  "carrierDispatch": "Direct Integration with StarTrack / Toll"\n}'
        },
        '4': {
            title: '04 • Shop Floor Machine Kiosks & ATO STP 2',
            code: '{\n  "workstation": "CNC Plasma Cutter 02",\n  "runtimeLogged": "3.5 hrs (Machine Direct)",\n  "operatorHours": "7.6 hrs (Single Touch Payroll 2)",\n  "payEvent": "STP Phase 2 Disaggregated Gross",\n  "superannuation": "11.5% SG Allocated to Clearing House",\n  "labourVariance": "0.4 hrs Under Quoted Plan"\n}'
        },
        '5': {
            title: '05 • Two-Way Xero & MYOB Financial Reconciliation',
            code: '{\n  "syncTarget": "Xero / MYOB API",\n  "taxInvoice": "INV-2026-4421 Dispatched to Debtor",\n  "cogsRecognised": "AU$8,940.00",\n  "gstReported": "AU$1,485.00 (BAS G1 & 1A Ledger)",\n  "trueGrossMargin": "39.8% (Quoted 38.0%)",\n  "reconciliation": "Bank Feed Matched Automatically"\n}'
        }
    };

    var steps = document.querySelectorAll('.au-pipe-step');
    var titleEl = document.getElementById('auPayloadTitle');
    var codeEl = document.getElementById('auPayloadCode');

    steps.forEach(function(st){
        st.addEventListener('click', function(){
            steps.forEach(function(s){ s.classList.remove('active'); });
            this.classList.add('active');
            var stepNum = this.getAttribute('data-step');
            if (payloads[stepNum]) {
                if (titleEl) titleEl.innerHTML = payloads[stepNum].title;
                if (codeEl) codeEl.textContent = payloads[stepNum].code;
            }
        });
    });

    // 2. Interactive 3-Year TCO & Seat Calculator
    var seatData = {
        '15': { subMo: 'AU$2,700 / mo', subImpl: 'AU$75,000', subTot: 'AU$172,200', savings: 'AU$85,000+ Saved' },
        '30': { subMo: 'AU$5,400 / mo', subImpl: 'AU$110,000', subTot: 'AU$304,400', savings: 'AU$140,000+ Saved' },
        '50': { subMo: 'AU$9,000 / mo', subImpl: 'AU$150,000', subTot: 'AU$474,000', savings: 'AU$235,000+ Saved' },
        '80': { subMo: 'AU$14,400 / mo', subImpl: 'AU$180,000', subTot: 'AU$698,400', savings: 'AU$410,000+ Saved' }
    };

    var calcBtns = document.querySelectorAll('.au-calc-btn');
    var subMoEl = document.getElementById('calcSubMonthly');
    var subImplEl = document.getElementById('calcSubImpl');
    var subTotEl = document.getElementById('calcSubTotal');
    var savEl = document.getElementById('calcSavings');

    calcBtns.forEach(function(btn){
        btn.addEventListener('click', function(){
            calcBtns.forEach(function(b){ b.classList.remove('active'); });
            this.classList.add('active');
            var seats = this.getAttribute('data-seats');
            if (seatData[seats]) {
                if (subMoEl) subMoEl.textContent = seatData[seats].subMo;
                if (subImplEl) subImplEl.textContent = seatData[seats].subImpl;
                if (subTotEl) subTotEl.textContent = seatData[seats].subTot;
                if (savEl) savEl.textContent = seatData[seats].savings;
            }
        });
    });
})();
