from html.parser import HTMLParser
import subprocess

class ScriptExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_script = False
        self.scripts = []
    def handle_starttag(self, tag, attrs):
        if tag == 'script':
            self.in_script = True
    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_script = False
    def handle_data(self, data):
        if self.in_script:
            self.scripts.append(data)

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()
parser = ScriptExtractor()
parser.feed(html)
script = '\n'.join(parser.scripts)
with open('tmp_script.js', 'w', encoding='utf-8') as f:
    f.write(script)
subprocess.run(['node', '--check', 'tmp_script.js'], check=True)
print('JS syntax OK')