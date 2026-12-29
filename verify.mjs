import assert from 'node:assert/strict'

const url = 'http://localhost:8080/api/shipments'
async function request(method, status, path = '', body) {
  const response = await fetch(url + path, {
    method, headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:3000' },
    body: JSON.stringify(body),
  })
  assert.equal(response.status, status)
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000')
  console.log(method, '/api/shipments' + path, response.status)
  if (status === 200 || status === 201) return response.json()
}

const input = { senderName: 'API Test', receiverName: 'QA', destination: 'Galle', status: 'PENDING' }
assert.ok(Array.isArray(await request('GET', 200)))
await request('POST', 400, '', { ...input, destination: '   ' })
const created = await request('POST', 201, '', input)
assert.match(created.id, /^[a-f0-9]{24}$/)
const path = '/' + created.id
try {
  assert.deepEqual(await request('GET', 200, path), { ...input, id: created.id })
  const edited = { ...input, status: 'DELIVERED' }
  assert.deepEqual(await request('PUT', 200, path, edited), { ...edited, id: created.id })
  assert.equal((await request('GET', 200, path)).status, 'DELIVERED')
} finally {
  await request('DELETE', 204, path)
}
await request('GET', 404, path)
console.log('All five endpoint checks passed.')
