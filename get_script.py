with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

start = content.find('<script>')
end = content.find('</script>', start)

script_content = content[start+8:end]
with open('original_script.js', 'w', encoding='utf-8') as f:
    f.write(script_content)
print(f"Extracted {len(script_content)} bytes of script.")
