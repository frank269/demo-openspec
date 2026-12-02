const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

async function withServer(fn) {
  const s = createServer();
  await new Promise((r) => s.listen(0, r));
  try { await fn(`http://127.0.0.1:${s.address().port}`); } finally { s.close(); }
}

test("tạo todo hợp lệ trả 201 và liệt kê được", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos", { method: "POST", body: JSON.stringify({ title: "việc 1" }) });
    assert.equal(r.status, 201);
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list.length, 1);
    assert.equal(list[0].title, "việc 1");
  });
});

test("title rỗng bị từ chối 400", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos", { method: "POST", body: JSON.stringify({ title: "  " }) });
    assert.equal(r.status, 400);
  });
});
