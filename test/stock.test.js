const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

let server;
let baseUrl;

function req(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const u = new URL(path, baseUrl);
    const r = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname,
        method,
        headers: data
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(data),
            }
          : {},
      },
      (res) => {
        let out = '';
        res.on('data', (c) => (out += c));
        res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(out) }));
      }
    );
    r.on('error', reject);
    if (data) r.write(data);
    r.end();
  });
}

describe('Stock API', () => {
  before((_, done) => {
    server = app.listen(0, () => {
      baseUrl = `http://127.0.0.1:${server.address().port}`;
      done();
    });
  });

  after((_, done) => server.close(done));

  it('valid case', async () => {
    const res = await req('POST', '/stock', { quantity: 50, sold: 12 });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { remainingStock: 38 });
  });

  it('invalid case', async () => {
    const res = await req('POST', '/stock', { quantity: 10, sold: 20 });
    assert.equal(res.status, 400);
  });
});