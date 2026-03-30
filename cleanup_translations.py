import os
import re

directory = r"c:\Users\rthsa\OneDrive\Desktop\ICT BASICS LVL3 & LVL 4 PROJECT"

for filename in os.listdir(directory):
    if filename.endswith(".html"):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # 1. Remove Google Translate Styles
        # Looks for <style> ... /* Modern Google Translate Stylizing */ ... </style>
        content = re.sub(r'<style>\s*/\* Modern Google Translate Stylizing \*/.*?</style>', '', content, flags=re.DOTALL)
        
        # 2. Remove the google_translate_element div
        content = re.sub(r'<div id=["\']google_translate_element["\']></div>', '', content)
        
        # 3. Remove the googleTranslateElementInit function
        content = re.sub(r'// Google Translate Init.*?function googleTranslateElementInit\(.*?\}.*?\}', '', content, flags=re.DOTALL)
        
        # 4. Remove the script tag for google translate
        content = re.sub(r'<script type=["\']text/javascript["\'] src=["\']//translate.google.com/translate_a/element.js\?cb=googleTranslateElementInit["\']></script>', '', content)
        
        # 5. Remove any leftover script calls
        content = re.sub(r'new google\.translate\.TranslateElement\(.*?\);', '', content, flags=re.DOTALL)

        # 6. Add translator.js if not already present
        if 'src="translator.js"' not in content:
            content = content.replace('</body>', '    <script src="translator.js"></script>\n</body>')

        # Clean up double empty lines caused by removals
        content = re.sub(r'\n\s*\n\s*\n', '\n\n', content)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Translation injection complete.")
