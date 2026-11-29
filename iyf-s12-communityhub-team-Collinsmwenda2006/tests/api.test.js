const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let base;

before(() => new Promise((resolve) => {
    server = app.listen(0, () => {
        base = `http://localhost:${server.address().port}`;
        resolve();
    });
}));
after(() => server.close());

const call = async (method, url, body, headers = {}) => {
    const res = await fetch(base + url, {
        method,
        headers: body ? { 'Content-Type': 'application/json', ...headers } : headers,
        body: typeof body === 'string' ? body : body && JSON.stringify(body)
    });
    const text = await res.text();
    const isJson = res.headers.get('content-type')?.includes('json');
    return { status: res.status, headers: res.headers, body: isJson ? JSON.parse(text) : text };
};

test('basic routes', async () => {
    for (const url of ['/', '/about', '/api/health', '/api/time']) {
        assert.equal((await call('GET', url)).status, 200, url);
    }
    assert.equal((await call('GET', '/nope')).status, 404);
});

test('post CRUD and likes', async () => {
    const created = await call('POST', '/api/posts', {
        title: 'Test post', content: 'Long enough content', author: 'Collins'
    });
    assert.equal(created.status, 201);
    const url = `/api/posts/${created.body.id}`;

    assert.equal((await call('GET', url)).body.title, 'Test post');
    const updated = await call('PUT', url, { title: 'New title' });
    assert.equal(updated.body.title, 'New title');
    assert.equal(updated.body.content, 'Long enough content');
    assert.equal((await call('PATCH', url + '/like')).body.likes, 1);
    assert.equal((await call('DELETE', url)).status, 204);
    assert.equal((await call('GET', url)).status, 404);
});

test('post validation and bad input', async () => {
    assert.equal((await call('POST', '/api/posts', {})).body.errors.length, 3);
    assert.equal((await call('POST', '/api/posts')).status, 400);
    assert.equal((await call('POST', '/api/posts', { title: 123, content: [], author: 5 })).status, 400);
    assert.equal((await call('PUT', '/api/posts/1', { title: 'a' })).status, 400);
    assert.equal((await call('PUT', '/api/posts/999', { title: 'Valid' })).status, 404);
    assert.equal((await call('GET', '/api/posts/1abc')).status, 404);
    assert.equal((await call('POST', '/api/posts', '{bad json')).status, 400);
});

test('filter, search, sort, pagination', async () => {
    assert.equal((await call('GET', '/api/posts?author=john')).body[0].author, 'John Doe');
    assert.equal((await call('GET', '/api/posts?search=node')).body.length, 1);
    assert.equal((await call('GET', '/api/posts?sort=popular')).body[0].likes, 15);
    assert.equal((await call('GET', '/api/posts?sort=newest')).body[0].id, 2);
    const page = await call('GET', '/api/posts?page=2&limit=1');
    assert.equal(page.body[0].id, 2);
    assert.equal(page.headers.get('x-total-count'), '2');
    assert.equal((await call('GET', '/api/posts?page=-1&limit=abc')).body.length, 2);
    assert.equal((await call('GET', '/api/posts?author=a&author=b')).status, 200);
});

test('comments', async () => {
    const url = '/api/posts/2/comments';
    assert.deepEqual((await call('GET', url)).body, []);
    const added = await call('POST', url, { author: 'Collins', text: 'Nice' });
    assert.equal(added.status, 201);
    // a comment cannot be deleted through a different post
    assert.equal((await call('DELETE', `/api/posts/1/comments/${added.body.id}`)).status, 404);
    assert.equal((await call('DELETE', `${url}/${added.body.id}`)).status, 204);
    assert.equal((await call('POST', url, {})).status, 400);
    assert.equal((await call('GET', '/api/posts/999/comments')).status, 404);
});

test('users', async () => {
    assert.equal((await call('GET', '/api/users')).body.length, 2);
    assert.equal((await call('GET', '/api/users/1')).status, 200);
    assert.equal((await call('GET', '/api/users/999')).status, 404);
    const user = { name: 'Collins', email: 'collins@example.com' };
    assert.equal((await call('POST', '/api/users', user)).status, 201);
    assert.equal((await call('POST', '/api/users', user)).status, 409);
    assert.equal((await call('POST', '/api/users', { name: 'X', email: 'bad' })).status, 400);
});

test('auth and error handling', async () => {
    assert.equal((await call('GET', '/api/protected')).status, 401);
    assert.equal((await call('GET', '/api/protected', null, { Authorization: 'Bearer x' })).status, 200);
    assert.equal((await call('GET', '/api/error-test')).status, 500);
    assert.equal((await call('GET', '/api/async-error-test')).body.error.status, 500);
});
