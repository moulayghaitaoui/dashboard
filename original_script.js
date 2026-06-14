

            //// ------------ جدول المترشحين حسب المعاهد الوطنية (INSFP) والرتب ----------
            const insfpData = [
                { name: "بربيح – الجلفة", psep: 2, admin: 1, manager: 0, counselor: 0 },
                { name: "أمدور عبد الحق – قالمة", psep: 4, admin: 0, manager: 0, counselor: 0 },
                { name: "البرواقية – المدية", psep: 3, admin: 0, manager: 0, counselor: 0 },
                { name: "بواقنون – تيزي وزو", psep: 2, admin: 0, manager: 0, counselor: 1 },
                { name: "راس الوادي – برج بوعريريج", psep: 3, admin: 0, manager: 0, counselor: 0 },
                { name: "سبدو – تلمسان", psep: 2, admin: 1, manager: 0, counselor: 0 },
                { name: "لعجين ميلود – سيدي بلعباس", psep: 2, admin: 0, manager: 1, counselor: 0 },
                { name: "التسيير – الأغواط", psep: 5, admin: 0, manager: 0, counselor: 0 }
            ];

            const insfpTableBody = document.getElementById('insfpRankTable');
            insfpTableBody.innerHTML = "";

            let totalPsep = 0;
            let totalAdmin = 0;
            let totalManager = 0;
            let totalCounselor = 0;
            let grandTotal = 0;

            insfpData.forEach(item => {
                const total = item.psep + item.admin + item.manager + item.counselor;
                totalPsep += item.psep;
                totalAdmin += item.admin;
                totalManager += item.manager;
                totalCounselor += item.counselor;
                grandTotal += total;

                let row = `<tr>
        <td><strong>${item.name}</strong></td>
        <td style="text-align:center; font-weight:bold; color:#185FA5;">${item.psep}</td>
        <td style="text-align:center;">${item.admin}</td>
        <td style="text-align:center;">${item.manager}</td>
        <td style="text-align:center;">${item.counselor}</td>
        <td style="text-align:center;">
            <span class="badge" style="background:#8e44ad; color:white; min-width:30px; display:inline-block;">${total}</span>
        </td>
    </tr>`;
                insfpTableBody.innerHTML += row;
            });

            // إضافة صف المجموع الإجمالي
            let totalsRow = `<tr style="background: #f8fafc; font-weight: bold; border-top: 2px solid #ccc;">
        <td><strong>المجموع الإجمالي</strong></td>
        <td style="text-align:center; color:#185FA5;">${totalPsep}</td>
        <td style="text-align:center;">${totalAdmin}</td>
        <td style="text-align:center;">${totalManager}</td>
        <td style="text-align:center;">${totalCounselor}</td>
        <td style="text-align:center;">
            <span class="badge" style="background:#8e44ad; color:white; min-width:30px; display:inline-block;">${grandTotal}</span>
        </td>
    </tr>`;
            insfpTableBody.innerHTML += totalsRow;

            //// ------------ جدول المترشحين حسب المراكز (CFPA) والرتب ----------
            const cfpaData = [
                { name: "CFPA عين طويلة", psep: 1, tech: 1, counselor: 0, guidance: 0, admin: 0, manager: 0 },
                { name: "CFPA المزدور", psep: 4, tech: 0, counselor: 1, guidance: 0, admin: 0, manager: 0 },
                { name: "CFPA أم البواقي", psep: 3, tech: 1, counselor: 0, guidance: 0, admin: 0, manager: 0 },
                { name: "CFPA بني معوش", psep: 1, tech: 0, counselor: 0, guidance: 0, admin: 1, manager: 0 },
                { name: "CFPA تلاغمة", psep: 3, tech: 0, counselor: 0, guidance: 0, admin: 0, manager: 0 },
                { name: "CFPA تلمسان", psep: 4, tech: 1, counselor: 0, guidance: 0, admin: 1, manager: 0 },
                { name: "CFPA سوق الخميس", psep: 3, tech: 2, counselor: 0, guidance: 0, admin: 0, manager: 0 },
                { name: "CFPA وهران 01 (بنات)", psep: 1, tech: 2, counselor: 1, guidance: 1, admin: 0, manager: 1 },
                { name: "CFPA جيجل", psep: 3, tech: 1, counselor: 0, guidance: 0, admin: 0, manager: 0 }
            ];

            const cfpaTableBody = document.getElementById('cfpaRankTable');
            cfpaTableBody.innerHTML = "";

            let totalCfpaPsep = 0;
            let totalCfpaTech = 0;
            let totalCfpaCounselor = 0;
            let totalCfpaGuidance = 0;
            let totalCfpaAdmin = 0;
            let totalCfpaManager = 0;
            let grandCfpaTotal = 0;

            cfpaData.forEach(item => {
                const total = item.psep + item.tech + item.counselor + item.guidance + item.admin + item.manager;
                totalCfpaPsep += item.psep;
                totalCfpaTech += item.tech;
                totalCfpaCounselor += item.counselor;
                totalCfpaGuidance += item.guidance;
                totalCfpaAdmin += item.admin;
                totalCfpaManager += item.manager;
                grandCfpaTotal += total;

                let row = `<tr>
        <td><strong>${item.name}</strong></td>
        <td style="text-align:center; font-weight:bold; color:#16a085;">${item.psep}</td>
        <td style="text-align:center;">${item.tech}</td>
        <td style="text-align:center;">${item.counselor}</td>
        <td style="text-align:center;">${item.guidance}</td>
        <td style="text-align:center;">${item.admin}</td>
        <td style="text-align:center;">${item.manager}</td>
        <td style="text-align:center;">
            <span class="badge" style="background:#1abc9c; color:white; min-width:30px; display:inline-block;">${total}</span>
        </td>
    </tr>`;
                cfpaTableBody.innerHTML += row;
            });

            let cfpaTotalsRow = `<tr style="background: #f8fafc; font-weight: bold; border-top: 2px solid #ccc;">
        <td><strong>المجموع الإجمالي</strong></td>
        <td style="text-align:center; color:#16a085;">${totalCfpaPsep}</td>
        <td style="text-align:center;">${totalCfpaTech}</td>
        <td style="text-align:center;">${totalCfpaCounselor}</td>
        <td style="text-align:center;">${totalCfpaGuidance}</td>
        <td style="text-align:center;">${totalCfpaAdmin}</td>
        <td style="text-align:center;">${totalCfpaManager}</td>
        <td style="text-align:center;">
            <span class="badge" style="background:#1abc9c; color:white; min-width:30px; display:inline-block;">${grandCfpaTotal}</span>
        </td>
    </tr>`;
            cfpaTableBody.innerHTML += cfpaTotalsRow;

            // --- جدول المعاهد والمراكز والمترشحين ---
            const institutesData = [
                { name: "المعهد الوطني المتخصص في التكوين المهني لعجين ميلود – سيدي بلعباس", count: 3, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني بالبرواقية – المدية", count: 3, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني للتسيير – الأغواط", count: 5, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني أمدور عبد الحق – قالمة", count: 4, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني سبدو – تلمسان", count: 3, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني راس الوادي – برج بوعريريج", count: 3, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني بواقنون – تيزي وزو", count: 3, type: "INSFP" },
                { name: "المعهد الوطني المتخصص في التكوين المهني بربيح – الجلفة", count: 3, type: "INSFP" },

                { name: "مركز التكوين المهني و التمهين عين طويلة – خنشلة", count: 2, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين المزدور – البويرة", count: 5, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين أم البواقي", count: 4, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين بني معوش – بجاية", count: 2, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين تلاغمة – ميلة", count: 3, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين تلمسان", count: 6, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين سوق الخميس – البويرة", count: 5, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين للبنات وهران 01", count: 6, type: "CFPA" },
                { name: "مركز التكوين المهني و التمهين جيجل", count: 4, type: "CFPA" }
            ];

            function renderInstitutesTable(filterType, btnElem) {
                if (btnElem) {
                    btnElem.parentElement.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                    btnElem.classList.add('active');
                }

                const tbody = document.getElementById('institutesTableBody');
                tbody.innerHTML = "";
                let totalCount = 0;

                const filtered = filterType === 'all' ? institutesData : institutesData.filter(i => i.type === filterType);

                filtered.forEach(item => {
                    totalCount += item.count;
                    const badge = item.type === 'INSFP' ? '<span class="badge-type type-insfp" style="margin-right:8px;">معهد</span>' : '<span class="badge-type type-cfpa" style="margin-right:8px;">مركز</span>';
                    let row = `<tr>
            <td><strong>${item.name}</strong>${badge}</td>
            <td style="text-align:center"><span class="badge badge-m">${item.count}</span></td>
        </tr>`;
                    tbody.innerHTML += row;
                });

                // إضافة صف المجموع
                let totalRow = `<tr style="background: #f8fafc; font-weight: bold;">
            <td><strong>المجموع</strong></td>
            <td style="text-align:center"><span class="badge" style="background: var(--primary); color: white;">${totalCount}</span></td>
        </tr>`;
                tbody.innerHTML += totalRow;
            }

            // 초기 랜더링 (Initial Render)
            document.addEventListener('DOMContentLoaded', () => {
                renderInstitutesTable('all');
            });
            // --- 1. الخريطة التفاعلية ---
            am5.ready(function () {
                var root = am5.Root.new("mapdiv");
                root.setThemes([am5themes_Animated.new(root)]);

                root.container.set("layout", root.verticalLayout);

                var chart = root.container.children.push(am5map.MapChart.new(root, {
                    projection: am5map.geoMercator(),
                    panX: "none", panY: "none", wheelY: "none",
                    height: am5.percent(85)
                }));
                var polygonSeries = chart.series.push(am5map.MapPolygonSeries.new(root, {
                    geoJSON: am5geodata_algeriaLow,
                    valueField: "value",
                    calculateAggregates: true
                }));
                // --- إعداد تصميم واضح للتلميحات (Tooltip) ---
                var tooltip = am5.Tooltip.new(root, {
                    getFillFromSprite: false,
                    autoTextColor: false
                });
                tooltip.get("background").setAll({
                    fill: am5.color(0xffffff),
                    fillOpacity: 0.95,
                    stroke: am5.color(0x185FA5),
                    strokeWidth: 2,
                    cornerRadius: 8
                });
                tooltip.label.setAll({
                    fill: am5.color(0x333333),
                    fontSize: 15,
                    fontFamily: "'Segoe UI', Tahoma",
                    fontWeight: "bold",
                    textAlign: "center"
                });

                polygonSeries.mapPolygons.template.set("tooltip", tooltip);
                polygonSeries.mapPolygons.template.setAll({ tooltipHTML: "<div style='direction:rtl; padding: 5px;'><span style='color: #185FA5; font-size: 16px;'>{name}</span><br/>عدد المترشحين: <span style='color: #e74c3c;'>{value}</span></div>", fill: am5.color(0xe0e0e0) });
                polygonSeries.set("heatRules", [{ target: polygonSeries.mapPolygons.template, dataField: "value", min: am5.color(0xd1e9ff), max: am5.color(0x185FA5), key: "fill" }]);

                polygonSeries.data.setAll([
                    // المراكز (CFPA)
                    { id: "DZ-40", value: 2 },   // خنشلة - عين طويلة (2)
                    { id: "DZ-10", value: 10 },  // البويرة - المزدور (5) + سوق الخميس (5)
                    { id: "DZ-04", value: 4 },   // أم البواقي (4)
                    { id: "DZ-06", value: 2 },   // بجاية - بني معوش (2)
                    { id: "DZ-43", value: 3 },   // ميلة - تلاغمة (3)
                    { id: "DZ-31", value: 6 },   // وهران 01 بنات (6)
                    { id: "DZ-18", value: 4 },   // جيجل (4)
                    // المعاهد (INSFP)
                    { id: "DZ-17", value: 3 },   // الجلفة - بربيح (3)
                    { id: "DZ-24", value: 4 },   // قالمة - أمدور (4)
                    { id: "DZ-26", value: 3 },   // المدية - البرواقية (3)
                    { id: "DZ-15", value: 3 },   // تيزي وزو - بواقنون (3)
                    { id: "DZ-34", value: 3 },   // برج بوعريريج - راس الوادي (3)
                    { id: "DZ-22", value: 3 },   // سيدي بلعباس - لعجين ميلود (3)
                    { id: "DZ-03", value: 5 },   // الأغواط - التسيير (5)
                    // تلمسان: CFPA (6) + INSFP سبدو (3)
                    { id: "DZ-13", value: 9 }
                ]);

                // --- HeatLegend مفتاح الخريطة ---
                var heatLegend = root.container.children.push(am5.HeatLegend.new(root, {
                    orientation: "horizontal",
                    startColor: am5.color(0xd1e9ff),
                    endColor: am5.color(0x185FA5),
                    stepCount: 5,
                    width: am5.percent(85),
                    align: "center",
                    marginTop: 15
                }));

                heatLegend.set("background", am5.RoundedRectangle.new(root, {
                    fill: am5.color(0xffffff),
                    fillOpacity: 0.95,
                    cornerRadiusTL: 10,
                    cornerRadiusTR: 10,
                    cornerRadiusBL: 10,
                    cornerRadiusBR: 10,
                    stroke: am5.color(0xdddddd),
                    strokeOpacity: 1
                }));

                heatLegend.startLabel.setAll({ fontSize: 13, fontWeight: "bold", fontFamily: "'Segoe UI', Tahoma", fill: am5.color(0x333333), paddingLeft: 10, paddingBottom: 5, paddingTop: 5, direction: "rtl" });
                heatLegend.endLabel.setAll({ fontSize: 13, fontWeight: "bold", fontFamily: "'Segoe UI', Tahoma", fill: am5.color(0x333333), paddingRight: 10, paddingBottom: 5, paddingTop: 5, direction: "rtl" });

                polygonSeries.events.on("datavalidated", function () {
                    heatLegend.set("startValue", polygonSeries.getPrivate("valueLow"));
                    heatLegend.set("endValue", polygonSeries.getPrivate("valueHigh"));

                    // توليد التدرجات الرقمية على التسميات بشكل ملموس!
                    let lowVal = polygonSeries.getPrivate("valueLow");
                    let highVal = polygonSeries.getPrivate("valueHigh");
                    heatLegend.set("startText", "أقل (" + lowVal + " مترشحين)");
                    heatLegend.set("endText", "أكثر (" + highVal + " مترشحين)");
                });
            });

            // --- 1.1 مخطط تصنيف التنقل (دائرة مثلثية / Pie Chart) ---
            new Chart(document.getElementById('mobilityPie'), {
                type: 'doughnut',
                data: {
                    labels: ['تنقل داخلي (نفس الولاية)', 'تنقل خارجي (بين الولايات)'],
                    datasets: [{
                        data: [14, 13],
                        backgroundColor: ['#27ae60', '#e74c3c'],
                        cutout: '50%'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 14 } } },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    let label = context.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    let value = context.raw;
                                    let total = context.chart._metasets[context.datasetIndex].total;
                                    let percentage = ((value / total) * 100).toFixed(1) + '%';
                                    return label + value + ' مترشح (' + percentage + ')';
                                }
                            }
                        }
                    }
                }
            });

            // --- 1.2 مخطط تصنيف التنقل - مراكز (Pie Chart) ---
            new Chart(document.getElementById('mobilityCenterPie'), {
                type: 'doughnut',
                data: {
                    labels: ['تنقل داخلي', 'تنقل خارجي'],
                    datasets: [{
                        data: [17, 23],
                        backgroundColor: ['#27ae60', '#e74c3c'],
                        cutout: '50%'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 13 } } },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    let label = context.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    let value = context.raw;
                                    let total = context.chart._metasets[context.datasetIndex].total;
                                    let percentage = ((value / total) * 100).toFixed(1) + '%';
                                    return label + value + ' مترشح (' + percentage + ')';
                                }
                            }
                        }
                    }
                }
            });

            // --- 2. مخطط نسبة المعاهد (دائري) ---
            new Chart(document.getElementById('institutePie'), {
                type: 'pie',
                data: {
                    labels: [
                        'معهد الأغواط',
                        'معهد قالمة',
                        'معهد الجلفة',
                        'معهد المدية',
                        'معهد تيزي وزو',
                        'معهد برج بوعريريج',
                        'معهد تلمسان',
                        'معهد سيدي بلعباس'
                    ],
                    datasets: [{
                        data: [5, 4, 3, 3, 3, 3, 3, 3],
                        backgroundColor: [
                            '#185FA5', '#1abc9c', '#f39c12', '#e74c3c',
                            '#9b59b6', '#34495e', '#f1c40f', '#3498db'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'right', labels: { font: { family: "'Segoe UI', Tahoma", size: 10 } } },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    let label = context.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    let value = context.raw;
                                    let total = context.chart._metasets[context.datasetIndex].total;
                                    let percentage = ((value / total) * 100).toFixed(1) + '%';
                                    return label + value + ' مترشح/ة (' + percentage + ')';
                                }
                            }
                        }
                    }
                }
            });

            // --- 2.2 مخطط نسبة المراكز (دائري) ---
            new Chart(document.getElementById('centerPie'), {
                type: 'pie',
                data: {
                    labels: [
                        'تلمسان (6)',
                        'سوق الخميس (5)',
                        'المزدور (5)',
                        'أم البواقي (4)',
                        'جيجل (4)',
                        'وهران 01 (6)',
                        'عين طويلة (2)',
                        'بني معوش (2)',
                        'تلاغمة (3)'
                    ],
                    datasets: [{
                        data: [6, 5, 5, 4, 4, 6, 2, 2, 3],
                        backgroundColor: [
                            '#3498db', '#e67e22', '#e74c3c', '#f1c40f',
                            '#1abc9c', '#9b59b6', '#2ecc71', '#34495e', '#f39c12'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    layout: { padding: { bottom: 10 } },
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                font: { family: "'Segoe UI', Tahoma", size: 10 },
                                padding: 8,
                                boxWidth: 12,
                                maxWidth: 200
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    let label = context.label || '';
                                    if (label) { label += ': '; }
                                    let value = context.raw;
                                    let total = context.chart._metasets[context.datasetIndex].total;
                                    let percentage = ((value / total) * 100).toFixed(2) + '%';
                                    return label + value + ' مترشح (' + percentage + ')';
                                }
                            }
                        }
                    }
                }
            });

            // --- 3. مخطط الرتب الحالية (Bar Chart) ---
            const rankFullNames = [
                "أستاذ متخصص في التكوين والتعليم المهنيين (بمختلف الصيغ)",
                "متصرف رئيسي أو رتبة معادلة",
                "مقتصد مسيّر لمؤسسات التكوين والتعليم المهنيين",
                "مستشار رئيسي في التوجيه والتقييم والإدماج المهنيين"
            ];
            new Chart(document.getElementById('rankBarChart'), {
                type: 'bar',
                data: {
                    labels: ['أستاذ متخصص', 'متصرف رئيسي', 'مقتصد مسيّر', 'مستشار رئيسي'],
                    datasets: [
                        {
                            label: 'عدد المترشحين',
                            data: [23, 2, 1, 1],
                            backgroundColor: ['#2980b9', '#8e44ad', '#27ae60', '#f39c12'],
                            borderRadius: 4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                title: function (context) {
                                    return rankFullNames[context[0].dataIndex];
                                }
                            }
                        }
                    },
                    scales: {
                        y: { beginAtZero: true, ticks: { stepSize: 5 } }
                    }
                }
            });

            // --- 3.2 مخطط الرتب الحالية لمدير المركز (Bar Chart) ---
            const rankCenterFullNames = [
                "أستاذ متخصص في التكوين والتعليم المهنيين (بمختلف الصيغ)",
                "مساعد تقني وبيداغوجي",
                "مستشار رئيسي في التوجيه والتقييم والإدماج المهنيين",
                "مستشار التوجيه والإدماج المهنيين",
                "متصرف / متصرف محلل",
                "مقتصد مسير لمؤسسات التكوين والتعليم المهنيين"
            ];

            new Chart(document.getElementById('rankCenterBarChart'), {
                type: 'bar',
                data: {
                    labels: ['أستاذ متخصص', 'مساعد تقني', 'مستشار رئيسي', 'مستشار توجيه', 'متصرف', 'مقتصد'],
                    datasets: [
                        {
                            label: 'عدد المترشحين',
                            data: [23, 9, 3, 1, 2, 2],
                            backgroundColor: ['#2ecc71', '#f1c40f', '#3498db', '#a55eea', '#795548', '#e67e22'],
                            borderRadius: 4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                title: function (context) {
                                    return rankCenterFullNames[context[0].dataIndex];
                                }
                            }
                        }
                    },
                    scales: {
                        y: { beginAtZero: true, ticks: { stepSize: 5 } }
                    }
                }
            });

            // --- 3.3 مخطط أعمدة مكدسة لتوزيع الرتب في معاهد INSFP ---
            const insfpNames = insfpData.map(item => item.name);

            new Chart(document.getElementById('stackedInsfpBarChart'), {
                type: 'bar',
                data: {
                    labels: insfpNames,
                    datasets: [
                        { label: 'أستاذ متخصص', data: insfpData.map(item => item.psep), backgroundColor: '#185FA5' },
                        { label: 'متصرف رئيسي', data: insfpData.map(item => item.admin), backgroundColor: '#8e44ad' },
                        { label: 'مقتصد مسيّر', data: insfpData.map(item => item.manager), backgroundColor: '#e67e22' },
                        { label: 'مستشار رئيسي', data: insfpData.map(item => item.counselor), backgroundColor: '#27ae60' }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 12 } } },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                label: function (context) {
                                    let label = context.dataset.label || '';
                                    if (label) { label += ': '; }
                                    if (context.raw !== null && context.raw > 0) {
                                        label += context.raw;
                                        return label;
                                    }
                                    return null;
                                }
                            }
                        }
                    },
                    scales: {
                        x: { stacked: true },
                        y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
                    }
                }
            });

            // --- 3.4 مخطط أعمدة مكدسة لتوزيع الرتب في مراكز CFPA ---
            const cfpaNames = cfpaData.map(item => item.name.replace('CFPA ', ''));

            new Chart(document.getElementById('stackedCfpaBarChart'), {
                type: 'bar',
                data: {
                    labels: cfpaNames,
                    datasets: [
                        { label: 'أستاذ متخصص', data: cfpaData.map(item => item.psep), backgroundColor: '#2ecc71', borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 0, bottomRight: 0 } },
                        { label: 'مساعد تقني', data: cfpaData.map(item => item.tech), backgroundColor: '#f1c40f' },
                        { label: 'مستشار رئيسي', data: cfpaData.map(item => item.counselor), backgroundColor: '#3498db' },
                        { label: 'مستشار توجيه', data: cfpaData.map(item => item.guidance), backgroundColor: '#e74c3c' },
                        { label: 'متصرف', data: cfpaData.map(item => item.admin), backgroundColor: '#9b59b6' },
                        { label: 'مقتصد', data: cfpaData.map(item => item.manager), backgroundColor: '#e67e22' }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { font: { family: "'Segoe UI', Tahoma", size: 12 } } },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            callbacks: {
                                label: function (context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.raw !== null && context.raw > 0) {
                                        label += context.raw;
                                        return label;
                                    }
                                    return null;
                                }
                            }
                        }
                    },
                    scales: {
                        x: { stacked: true },
                        y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
                    }
                }
            });

            // --- 4. تعبئة الجداول ---
            const mainData = [
                { n: "مركز تلمسان", w: "تلمسان", t: 29, m: 19, f: 10 },
                { n: "معهد الأغواط", w: "الأغواط", t: 18, m: 11, f: 7 },
                { n: "مركز وهران 01", w: "وهران", t: 12, m: 4, f: 8 }
            ];
            const vacantData = [
                { r: 1, w: "بومرداس", i: "م.ت.م.ت زموري" },
                { r: 2, w: "النعامة", i: "م.ت.م.ت عين الصفراء 02" },
                { r: 3, w: "عنابة", i: "م.ت.م.ت بوعاطي محمود" },
                { r: 4, w: "تيارت", i: "م.ت.م.ت قصر الشلالة" }
            ];

            const mainBody = document.getElementById('mainTableBody');
            mainData.forEach(d => {
                mainBody.innerHTML += `<tr><td><b>${d.n}</b></td><td>${d.w}</td><td>${d.t}</td>
        <td><span class="badge badge-m">${d.m}</span></td><td><span class="badge badge-f">${d.f}</span></td></tr>`;
            });

            // --- 5. وظائف النافذة المنبثقة ---
            function openModal() {
                const vBody = document.getElementById('vacantTableBody');
                vBody.innerHTML = "";
                vacantData.forEach(v => { vBody.innerHTML += `<tr><td>${v.r}</td><td><b>${v.w}</b></td><td>${v.i}</td></tr>`; });
                document.getElementById('vacantModal').style.display = "block";
            }
            function closeModal() { document.getElementById('vacantModal').style.display = "none"; }
            window.onclick = function (e) { if (e.target == document.getElementById('vacantModal')) closeModal(); }
        