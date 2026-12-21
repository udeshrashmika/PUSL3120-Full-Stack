
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await once(server, "listening");

    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
    if (server) {
        await new Promise((resolve, reject) => {
            server.close((error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve();
                }
            });
        });
    }
});

test("health endpoint returns status 200", async () => {
    const response = await fetch(`${baseUrl}/api/health`);

    assert.equal(response.status, 200);
});

test("health endpoint returns correct JSON response", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const data = await response.json();

    assert.equal(data.status, "success");
    assert.equal(data.message, "EventHub backend is running");
});

test("health endpoint returns JSON content type", async () => {
    const response = await fetch(`${baseUrl}/api/health`);

    assert.match(
        response.headers.get("content-type"),
        /application\/json/
    );
});

test("unknown endpoint returns status 404", async () => {
    const response = await fetch(`${baseUrl}/api/unknown`);

    assert.equal(response.status, 404);
});
