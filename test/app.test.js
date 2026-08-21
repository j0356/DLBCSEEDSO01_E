const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');

const app = require('../app');

let baseUrl;
let server;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('home page describes the educational lab', async () => {
  const response = await fetch(baseUrl);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Campus Feedback/);
  assert.match(body, /Vulnerable application for IU Task 1.2/);
});

test('feedback page displays fictional seed data', async () => {
  const response = await fetch(`${baseUrl}/feedback`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /DLBCSEEDSO01_E/);
});

test('valid feedback can be submitted', async () => {
  const response = await fetch(`${baseUrl}/feedback`, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      name: 'Test Student',
      course: 'DLBCSEEDSO01_E',
      message: 'Fictional functional-test feedback.'
    })
  });

  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), '/feedback?submitted=true');
});

test('search returns matching feedback', async () => {
  const response = await fetch(`${baseUrl}/search?q=container`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /container-security examples/);
});

test('file viewer reads the default fixture', async () => {
  const response = await fetch(`${baseUrl}/lab/files`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /safe to display during normal application testing/);
});

test('diagnostics page does not execute a command without a host', async () => {
  const response = await fetch(`${baseUrl}/lab/diagnostics`);
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Network diagnostics/);
  assert.doesNotMatch(body, /Command output/);
});

test('unknown routes return a branded 404 page', async () => {
  const response = await fetch(`${baseUrl}/missing`);
  const body = await response.text();

  assert.equal(response.status, 404);
  assert.match(body, /Page not found/);
});
