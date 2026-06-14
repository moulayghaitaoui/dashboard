import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add PapaParse
papa_script = '<script src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>'
if 'papaparse.min.js' not in content:
    content = content.replace('<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>', 
                              f'<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>\n    {papa_script}')

# 2. Add Loading Overlay CSS
loading_css = """
        /* Loading Overlay */
        #loading-overlay {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(255, 255, 255, 0.9);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }
        .spinner {
            width: 50px;
            height: 50px;
            border: 5px solid var(--light);
            border-top: 5px solid var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
"""
if '#loading-overlay' not in content:
    content = content.replace('</style>', f'{loading_css}\n    </style>')

# 3. Add Loading Overlay HTML
loading_html = """
    <div id="loading-overlay">
        <div class="spinner"></div>
        <h2 style="margin-top: 20px; color: var(--primary);">جاري جلب البيانات من Google Sheets...</h2>
        <p style="color: #666; margin-top: 10px;">(الرجاء التأكد من إضافة رابط الجدول الصحيح في الكود)</p>
    </div>
"""
if 'id="loading-overlay"' not in content:
    content = content.replace('<body>', f'<body>\n{loading_html}')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Patch 1 applied.")
