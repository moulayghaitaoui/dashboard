import os

with open('data_from_image.csv', 'r', encoding='utf-8') as f:
    csv_content = f.read().strip()

with open('index.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

# Add the embedded data variable at the top of the script
embedded_var = f"const EMBEDDED_CSV_DATA = `{csv_content}`;\n"

html_content = html_content.replace(
    'const GOOGLE_SHEET_CSV_URL',
    embedded_var + '\n            const GOOGLE_SHEET_CSV_URL'
)

# Replace the last catch block with the embedded data fallback
old_catch = """                            .catch(proxyErr => {
                                // محاولة أخيرة عبر PapaParse مباشرة
                                Papa.parse(GOOGLE_SHEET_CSV_URL, {
                                    download: true,
                                    header: true,
                                    complete: function (results) {
                                        processData(results.data);
                                        document.getElementById('loading-overlay').style.display = 'none';
                                    },
                                    error: function (pErr) {
                                        showError("مشكلة في الاتصال بالإنترنت أو المتصفح يمنع جلب البيانات. يُنصح بفتح الملف عبر سيرفر محلي.");
                                    }
                                });
                            });"""

new_catch = """                            .catch(proxyErr => {
                                console.warn("Network fetch failed, falling back to embedded CSV data.");
                                // استخدام البيانات المدمجة مباشرة في حال منع المتصفح الاتصال
                                parseCSVText(EMBEDDED_CSV_DATA);
                                
                                // إظهار تنبيه بسيط للمستخدم بأنه يعرض البيانات المحلية
                                const alertDiv = document.createElement('div');
                                alertDiv.style = "background: #f39c12; color: white; text-align: center; padding: 10px; font-weight: bold;";
                                alertDiv.innerText = "تنبيه: المتصفح يمنع الاتصال بـ Google Sheets (لأنك تفتح الملف محلياً). يتم الآن عرض البيانات المدمجة الافتراضية.";
                                document.body.insertBefore(alertDiv, document.body.firstChild);
                            });"""

html_content = html_content.replace(old_catch, new_catch)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html_content)

print("HTML patched successfully with embedded CSV fallback.")
