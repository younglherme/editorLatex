// Editor LaTeX local: node server.js  ->  http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');

const PORT = 3000;
const DOC = path.join(__dirname, 'documento.tex');
const PAGE = path.join(__dirname, 'index.html');
const ENGINES = ['pdflatex', 'xelatex', 'lualatex'];

const readBody = req => new Promise(r => { let b = ''; req.on('data', c => b += c); req.on('end', () => r(b)); });

function compile(tex, engine, cb) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tex-'));
  fs.writeFileSync(path.join(dir, 'main.tex'), tex);
  execFile(engine, ['-interaction=nonstopmode', '-halt-on-error', 'main.tex'], { cwd: dir, timeout: 60000 }, () => {
    const pdf = path.join(dir, 'main.pdf');
    const log = fs.existsSync(path.join(dir, 'main.log')) ? fs.readFileSync(path.join(dir, 'main.log'), 'utf8') : 'Sem log.';
    const result = fs.existsSync(pdf) ? { pdf: fs.readFileSync(pdf) } : { error: log.split('\n').filter(l => l.startsWith('!') || l.startsWith('l.')).join('\n') || log.slice(-2000) };
    fs.rmSync(dir, { recursive: true, force: true });
    cb(result);
  });
}

http.createServer(async (req, res) => {
  if (req.method === 'GET' && req.url === '/') return res.end(fs.readFileSync(PAGE));
  if (req.method === 'GET' && req.url === '/doc') return res.end(fs.existsSync(DOC) ? fs.readFileSync(DOC) : '');
  if (req.method === 'POST' && req.url.startsWith('/compile')) {
    const tex = await readBody(req);
    const engine = new URL(req.url, 'http://x').searchParams.get('engine');
    fs.writeFileSync(DOC, tex); // salva sempre o último texto
    return compile(tex, ENGINES.includes(engine) ? engine : 'pdflatex', r =>
      r.pdf ? res.writeHead(200, { 'Content-Type': 'application/pdf' }).end(r.pdf)
            : res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end(r.error));
  }
  res.writeHead(404).end();
}).listen(PORT, () => console.log(`Editor em http://localhost:${PORT}`));
