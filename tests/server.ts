/** The exported site for the browser tests, as `serve out` shows it, plus the jobs that Careers asks the server for (tests/fixtures/jobs.json). */
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
// @ts-expect-error -- it comes without types
import handler from 'serve-handler';

const jobs = `{"jobs":${readFileSync(new URL('./fixtures/jobs.json', import.meta.url), 'utf8')}}`;

const twins = [{ path: '/digital-twins/physical-assets', title: 'Digital twins for physical assets', kind: 'Digital twins' }, { path: '/digital-twins/operations', title: 'Digital twins for operations', kind: 'Digital twins' }];

createServer((req, res) => {
  if (req.url === '/api/jobs') res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(jobs);
  else if (req.url === '/api/visit' && req.method === 'GET') res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ask":false,"currency":"INR"}'); // a visitor from India
  else if (req.url === '/api/guide') res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ ai: true, answer: 'We build live copies of machines and of whole operations.', pages: twins }));
  else if (req.url === '/api/find') res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ pages: twins }));
  else void handler(req, res, { public: 'out' });
}).listen(Number(process.env.PORT ?? 4400));
