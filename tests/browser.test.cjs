/* Exécution : node tests/browser.test.cjs ; CHROME_PATH choisit l’exécutable. */
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const screenshot = process.argv.includes('--screenshot');
const mobile = process.argv.includes('--mobile');
const screenshotPath = path.join(os.tmpdir(), mobile ? 'formation-ia-mobile.png' : 'formation-ia-home.png');
if (!fs.existsSync(chrome)) throw new Error('Indiquez le chemin de Chrome en argument.');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'formation-ia-browser-'));
const types = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8' };
const server = http.createServer((req, res) => {
  const file = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, body) => { res.writeHead(err ? 404 : 200, { 'Content-Type': types[path.extname(file)] || 'text/plain' }); res.end(err ? 'Not found' : body); });
});
server.listen(0, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}/${screenshot ? mobile ? 'tests/browser.html?preview=mobile' : 'index.html' : 'tests/browser.html'}`;
  // Chrome Windows impose une largeur minimale de fenêtre ; l’iframe conserve un vrai viewport mobile de 390 px.
  const child = spawn(chrome, ['--headless=new', '--disable-gpu', '--disable-background-networking', '--no-first-run', '--disable-extensions', '--user-data-dir=' + profile, '--virtual-time-budget=15000', '--dump-dom', ...(screenshot ? ['--screenshot=' + screenshotPath, '--window-size=' + (mobile ? '500,1300' : '1440,1100')] : []), url], { windowsHide: true });
  let out = '', err = '';
  child.stdout.on('data', chunk => out += chunk);
  child.stderr.on('data', chunk => err += chunk);
  const timeout = setTimeout(() => { child.kill(); console.error('Délai du navigateur dépassé.'); process.exitCode = 1; server.close(); }, 45000);
  child.on('error', error => { console.error(error.message); process.exitCode = 1; clearTimeout(timeout); server.close(); });
  child.on('close', () => {
    clearTimeout(timeout); server.close();
    const report = out.match(/<pre id="result">([\s\S]*?)<\/pre>/)?.[1];
    console.log(screenshot ? screenshotPath : report || err.slice(-2000) || 'Aucun résultat du navigateur.');
    if (!screenshot && !out.includes('data-result="passed"')) process.exitCode = 1;
    // Le profil temporaire est conservé si Chrome a encore des processus de fin de session.
    console.log('Profil de test isolé : ' + profile);
  });
});
