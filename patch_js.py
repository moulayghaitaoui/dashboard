import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

start_tag = '<script>'
end_tag = '</script>'
start_idx = content.find(start_tag)
# Find the LAST script tag in case there are multiple
end_idx = content.rfind(end_tag)

new_js = """
const GOOGLE_SHEET_CSV_URL = "YOUR_GOOGLE_SHEET_CSV_URL_HERE"; 
// الرجاء استخدام الرابط بصيغة CSV بعد إنشاء جدول جديد منظم
// الأعمدة المطلوبة: الاسم واللقب، نوع المؤسسة، اسم المؤسسة، الولاية، ولاية الإقامة (للتنقل)، الرتبة الحالية

let insfpData = [];
let cfpaData = [];
let institutesData = [];
let mapData = [];

// Chart variables
let mapRoot = null;
let charts = {};

document.addEventListener('DOMContentLoaded', () => {
    if (GOOGLE_SHEET_CSV_URL === "YOUR_GOOGLE_SHEET_CSV_URL_HERE") {
        document.getElementById('loading-overlay').innerHTML = `
            <div style="text-align: center; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                <h2 style="color: #e74c3c;">خطأ: لم يتم إضافة رابط قاعدة البيانات</h2>
                <p style="color: #666; margin-top: 10px; font-size: 16px;">
                    يرجى إنشاء جدول Google Sheets جديد (يحتوي على الأعمدة: الاسم واللقب، نوع المؤسسة، اسم المؤسسة، الولاية، ولاية الإقامة، الرتبة الحالية)،<br>
                    ثم تحويل الرابط إلى صيغة CSV وإضافته إلى المتغير GOOGLE_SHEET_CSV_URL في الكود.
                </p>
            </div>
        `;
        return;
    }

    Papa.parse(GOOGLE_SHEET_CSV_URL, {
        download: true,
        header: true,
        complete: function(results) {
            processData(results.data);
            document.getElementById('loading-overlay').style.display = 'none';
        },
        error: function(err) {
            document.getElementById('loading-overlay').innerHTML = `
                <div style="text-align: center; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                    <h2 style="color: #e74c3c;">حدث خطأ أثناء جلب البيانات</h2>
                    <p style="color: #666; margin-top: 10px;">${err.message}</p>
                </div>
            `;
        }
    });
});

function processData(data) {
    let totalCandidates = 0;
    let insfpMap = {};
    let cfpaMap = {};
    let wilayaCount = {};
    let mobilityInsfp = { internal: 0, external: 0 };
    let mobilityCfpa = { internal: 0, external: 0 };
    let rankInsfpMap = {};
    let rankCfpaMap = {};
    
    data.forEach(row => {
        if (!row['اسم المؤسسة']) return;
        totalCandidates++;
        
        let type = row['نوع المؤسسة']?.toUpperCase() || 'CFPA';
        if (type.includes('INSFP')) type = 'INSFP';
        else type = 'CFPA';
        
        let instName = row['اسم المؤسسة'];
        let wilaya = row['الولاية'] || '';
        let originalWilaya = row['ولاية الإقامة'] || wilaya; 
        let rank = row['الرتبة الحالية'] || '';
        
        if (wilaya) {
            wilayaCount[wilaya] = (wilayaCount[wilaya] || 0) + 1;
        }
        
        let isInternal = (wilaya === originalWilaya);
        if (type === 'INSFP') {
            if (isInternal) mobilityInsfp.internal++; else mobilityInsfp.external++;
        } else {
            if (isInternal) mobilityCfpa.internal++; else mobilityCfpa.external++;
        }
        
        if (type === 'INSFP') {
            if (!insfpMap[instName]) insfpMap[instName] = { count: 0, psep: 0, admin: 0, manager: 0, counselor: 0 };
            insfpMap[instName].count++;
            
            if (rank.includes('أستاذ')) insfpMap[instName].psep++;
            else if (rank.includes('متصرف')) insfpMap[instName].admin++;
            else if (rank.includes('مقتصد')) insfpMap[instName].manager++;
            else if (rank.includes('مستشار')) insfpMap[instName].counselor++;
            
            rankInsfpMap[rank] = (rankInsfpMap[rank] || 0) + 1;
        } else {
            if (!cfpaMap[instName]) cfpaMap[instName] = { count: 0, psep: 0, tech: 0, counselor: 0, guidance: 0, admin: 0, manager: 0 };
            cfpaMap[instName].count++;
            
            if (rank.includes('أستاذ')) cfpaMap[instName].psep++;
            else if (rank.includes('تقني')) cfpaMap[instName].tech++;
            else if (rank.includes('توجيه')) cfpaMap[instName].guidance++;
            else if (rank.includes('مستشار')) cfpaMap[instName].counselor++;
            else if (rank.includes('متصرف')) cfpaMap[instName].admin++;
            else if (rank.includes('مقتصد')) cfpaMap[instName].manager++;
            
            rankCfpaMap[rank] = (rankCfpaMap[rank] || 0) + 1;
        }
    });

    insfpData = Object.entries(insfpMap).map(([name, d]) => ({ name, ...d }));
    cfpaData = Object.entries(cfpaMap).map(([name, d]) => ({ name, ...d }));
    
    institutesData = [
        ...insfpData.map(d => ({ name: d.name, count: d.count, type: "INSFP" })),
        ...cfpaData.map(d => ({ name: d.name, count: d.count, type: "CFPA" }))
    ];
    
    mapData = Object.entries(wilayaCount).map(([id, value]) => ({ id, value }));

    renderInsfpTable();
    renderCfpaTable();
    renderInstitutesTable('all');

    initMap(mapData);
    initMobilityCharts(mobilityInsfp, mobilityCfpa);
    initInstitutePieCharts(insfpData, cfpaData);
    initRankBarCharts(rankInsfpMap, rankCfpaMap);
    initStackedBarCharts(insfpData, cfpaData);

    const kpis = document.querySelectorAll('.kpi-card span');
    if(kpis.length >= 4) {
        kpis[0].innerText = institutesData.length;
        kpis[1].innerText = insfpData.length;
        kpis[2].innerText = cfpaData.length;
        kpis[3].innerText = totalCandidates;
    }
}

function renderInsfpTable() {
    const tbody = document.getElementById('insfpRankTable');
    if(!tbody) return;
    tbody.innerHTML = "";
    let totals = { psep: 0, admin: 0, manager: 0, counselor: 0, grand: 0 };
    
    insfpData.forEach(item => {
        let total = item.psep + item.admin + item.manager + item.counselor;
        totals.psep += item.psep; totals.admin += item.admin; totals.manager += item.manager; totals.counselor += item.counselor; totals.grand += total;
        
        tbody.innerHTML += `<tr>
            <td><strong>${item.name}</strong></td>
            <td style="text-align:center; font-weight:bold; color:#185FA5;">${item.psep}</td>
            <td style="text-align:center;">${item.admin}</td>
            <td style="text-align:center;">${item.manager}</td>
            <td style="text-align:center;">${item.counselor}</td>
            <td style="text-align:center;"><span class="badge" style="background:#8e44ad; color:white;">${total}</span></td>
        </tr>`;
    });
    
    tbody.innerHTML += `<tr style="background: #f8fafc; font-weight: bold; border-top: 2px solid #ccc;">
        <td><strong>المجموع الإجمالي</strong></td>
        <td style="text-align:center; color:#185FA5;">${totals.psep}</td>
        <td style="text-align:center;">${totals.admin}</td>
        <td style="text-align:center;">${totals.manager}</td>
        <td style="text-align:center;">${totals.counselor}</td>
        <td style="text-align:center;"><span class="badge" style="background:#8e44ad; color:white;">${totals.grand}</span></td>
    </tr>`;
}

function renderCfpaTable() {
    const tbody = document.getElementById('cfpaRankTable');
    if(!tbody) return;
    tbody.innerHTML = "";
    let totals = { psep: 0, tech: 0, counselor: 0, guidance: 0, admin: 0, manager: 0, grand: 0 };
    
    cfpaData.forEach(item => {
        let total = item.psep + item.tech + item.counselor + item.guidance + item.admin + item.manager;
        totals.psep += item.psep; totals.tech += item.tech; totals.counselor += item.counselor; 
        totals.guidance += item.guidance; totals.admin += item.admin; totals.manager += item.manager; totals.grand += total;
        
        tbody.innerHTML += `<tr>
            <td><strong>${item.name}</strong></td>
            <td style="text-align:center; font-weight:bold; color:#16a085;">${item.psep}</td>
            <td style="text-align:center;">${item.tech}</td>
            <td style="text-align:center;">${item.counselor}</td>
            <td style="text-align:center;">${item.guidance}</td>
            <td style="text-align:center;">${item.admin}</td>
            <td style="text-align:center;">${item.manager}</td>
            <td style="text-align:center;"><span class="badge" style="background:#1abc9c; color:white;">${total}</span></td>
        </tr>`;
    });
    
    tbody.innerHTML += `<tr style="background: #f8fafc; font-weight: bold; border-top: 2px solid #ccc;">
        <td><strong>المجموع الإجمالي</strong></td>
        <td style="text-align:center; color:#16a085;">${totals.psep}</td>
        <td style="text-align:center;">${totals.tech}</td>
        <td style="text-align:center;">${totals.counselor}</td>
        <td style="text-align:center;">${totals.guidance}</td>
        <td style="text-align:center;">${totals.admin}</td>
        <td style="text-align:center;">${totals.manager}</td>
        <td style="text-align:center;"><span class="badge" style="background:#1abc9c; color:white;">${totals.grand}</span></td>
    </tr>`;
}

function renderInstitutesTable(filterType, btnElem) {
    if (btnElem) {
        btnElem.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btnElem.classList.add('active');
    }
    const tbody = document.getElementById('institutesTableBody');
    if(!tbody) return;
    tbody.innerHTML = "";
    let totalCount = 0;
    const filtered = filterType === 'all' ? institutesData : institutesData.filter(i => i.type === filterType);
    
    filtered.forEach(item => {
        totalCount += item.count;
        const badge = item.type === 'INSFP' ? '<span class="badge-type type-insfp" style="margin-right:8px;">معهد</span>' : '<span class="badge-type type-cfpa" style="margin-right:8px;">مركز</span>';
        tbody.innerHTML += `<tr>
            <td><strong>${item.name}</strong>${badge}</td>
            <td style="text-align:center"><span class="badge badge-m">${item.count}</span></td>
        </tr>`;
    });
    
    tbody.innerHTML += `<tr style="background: #f8fafc; font-weight: bold;">
        <td><strong>المجموع</strong></td>
        <td style="text-align:center"><span class="badge" style="background: var(--primary); color: white;">${totalCount}</span></td>
    </tr>`;
}

function initMap(mapData) {
    if (mapRoot) { mapRoot.dispose(); }
    am5.ready(function () {
        mapRoot = am5.Root.new("mapdiv");
        mapRoot.setThemes([am5themes_Animated.new(mapRoot)]);
        mapRoot.container.set("layout", mapRoot.verticalLayout);

        var chart = mapRoot.container.children.push(am5map.MapChart.new(mapRoot, {
            projection: am5map.geoMercator(),
            panX: "none", panY: "none", wheelY: "none",
            height: am5.percent(85)
        }));
        var polygonSeries = chart.series.push(am5map.MapPolygonSeries.new(mapRoot, {
            geoJSON: am5geodata_algeriaLow,
            valueField: "value",
            calculateAggregates: true
        }));

        var tooltip = am5.Tooltip.new(mapRoot, { getFillFromSprite: false, autoTextColor: false });
        tooltip.get("background").setAll({ fill: am5.color(0xffffff), fillOpacity: 0.95, stroke: am5.color(0x185FA5), strokeWidth: 2, cornerRadius: 8 });
        tooltip.label.setAll({ fill: am5.color(0x333333), fontSize: 15, fontFamily: "'Segoe UI', Tahoma", fontWeight: "bold", textAlign: "center" });

        polygonSeries.mapPolygons.template.set("tooltip", tooltip);
        polygonSeries.mapPolygons.template.setAll({ tooltipHTML: "<div style='direction:rtl; padding: 5px;'><span style='color: #185FA5; font-size: 16px;'>{name}</span><br/>عدد المترشحين: <span style='color: #e74c3c;'>{value}</span></div>", fill: am5.color(0xe0e0e0) });
        polygonSeries.set("heatRules", [{ target: polygonSeries.mapPolygons.template, dataField: "value", min: am5.color(0xd1e9ff), max: am5.color(0x185FA5), key: "fill" }]);

        polygonSeries.data.setAll(mapData);

        var heatLegend = mapRoot.container.children.push(am5.HeatLegend.new(mapRoot, {
            orientation: "horizontal", startColor: am5.color(0xd1e9ff), endColor: am5.color(0x185FA5), stepCount: 5, width: am5.percent(85), align: "center", marginTop: 15
        }));
        heatLegend.startLabel.setAll({ fontSize: 13, fontWeight: "bold", fontFamily: "'Segoe UI', Tahoma", fill: am5.color(0x333333), paddingLeft: 10, paddingBottom: 5, paddingTop: 5, direction: "rtl" });
        heatLegend.endLabel.setAll({ fontSize: 13, fontWeight: "bold", fontFamily: "'Segoe UI', Tahoma", fill: am5.color(0x333333), paddingRight: 10, paddingBottom: 5, paddingTop: 5, direction: "rtl" });

        polygonSeries.events.on("datavalidated", function () {
            let lowVal = polygonSeries.getPrivate("valueLow") || 0;
            let highVal = polygonSeries.getPrivate("valueHigh") || 0;
            heatLegend.set("startValue", lowVal);
            heatLegend.set("endValue", highVal);
            heatLegend.set("startText", "أقل (" + lowVal + " مترشحين)");
            heatLegend.set("endText", "أكثر (" + highVal + " مترشحين)");
        });
    });
}

function createChart(id, config) {
    if(!document.getElementById(id)) return;
    if (charts[id]) charts[id].destroy();
    charts[id] = new Chart(document.getElementById(id), config);
}

function initMobilityCharts(insfp, cfpa) {
    let opt = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 13 } } } } };
    createChart('mobilityPie', {
        type: 'doughnut',
        data: { labels: ['تنقل داخلي', 'تنقل خارجي'], datasets: [{ data: [insfp.internal, insfp.external], backgroundColor: ['#27ae60', '#e74c3c'], cutout: '50%' }] },
        options: opt
    });
    createChart('mobilityCenterPie', {
        type: 'doughnut',
        data: { labels: ['تنقل داخلي', 'تنقل خارجي'], datasets: [{ data: [cfpa.internal, cfpa.external], backgroundColor: ['#27ae60', '#e74c3c'], cutout: '50%' }] },
        options: opt
    });
}

function initInstitutePieCharts(insfpData, cfpaData) {
    let colors = ['#3498db', '#e67e22', '#e74c3c', '#f1c40f', '#1abc9c', '#9b59b6', '#2ecc71', '#34495e', '#f39c12', '#185FA5'];
    createChart('institutePie', {
        type: 'pie',
        data: { labels: insfpData.map(d => d.name), datasets: [{ data: insfpData.map(d => d.count), backgroundColor: colors }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { font: { family: "'Segoe UI', Tahoma", size: 10 } } } } }
    });
    createChart('centerPie', {
        type: 'pie',
        data: { labels: cfpaData.map(d => d.name), datasets: [{ data: cfpaData.map(d => d.count), backgroundColor: colors }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 10 }, padding: 8, boxWidth: 12, maxWidth: 200 } } } }
    });
}

function initRankBarCharts(rankInsfp, rankCfpa) {
    createChart('rankBarChart', {
        type: 'bar',
        data: {
            labels: Object.keys(rankInsfp),
            datasets: [{ data: Object.values(rankInsfp), backgroundColor: ['#2980b9', '#8e44ad', '#27ae60', '#f39c12', '#e74c3c', '#1abc9c'], borderRadius: 4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
    
    createChart('rankCenterBarChart', {
        type: 'bar',
        data: {
            labels: Object.keys(rankCfpa),
            datasets: [{ data: Object.values(rankCfpa), backgroundColor: ['#2ecc71', '#f1c40f', '#3498db', '#a55eea', '#795548', '#e67e22'], borderRadius: 4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
}

function initStackedBarCharts(insfp, cfpa) {
    createChart('stackedInsfpBarChart', {
        type: 'bar',
        data: {
            labels: insfp.map(i => i.name),
            datasets: [
                { label: 'أستاذ متخصص', data: insfp.map(i => i.psep), backgroundColor: '#185FA5' },
                { label: 'متصرف رئيسي', data: insfp.map(i => i.admin), backgroundColor: '#8e44ad' },
                { label: 'مقتصد مسيّر', data: insfp.map(i => i.manager), backgroundColor: '#e67e22' },
                { label: 'مستشار رئيسي', data: insfp.map(i => i.counselor), backgroundColor: '#27ae60' }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
    
    createChart('stackedCfpaBarChart', {
        type: 'bar',
        data: {
            labels: cfpa.map(i => i.name),
            datasets: [
                { label: 'أستاذ متخصص', data: cfpa.map(i => i.psep), backgroundColor: '#2ecc71' },
                { label: 'مساعد تقني', data: cfpa.map(i => i.tech), backgroundColor: '#f1c40f' },
                { label: 'مستشار', data: cfpa.map(i => i.counselor), backgroundColor: '#3498db' },
                { label: 'مستشار توجيه', data: cfpa.map(i => i.guidance), backgroundColor: '#e74c3c' },
                { label: 'متصرف', data: cfpa.map(i => i.admin), backgroundColor: '#9b59b6' },
                { label: 'مقتصد', data: cfpa.map(i => i.manager), backgroundColor: '#e67e22' }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } }, scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } } } }
    });
}

function openModal() {
    document.getElementById('vacantModal').style.display = "block";
}
function closeModal() { document.getElementById('vacantModal').style.display = "none"; }
window.onclick = function (e) { if (e.target == document.getElementById('vacantModal')) closeModal(); }
"""

new_content = content[:start_idx + len(start_tag)] + '\n' + new_js + '\n' + content[end_idx:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("JavaScript patched successfully.")
