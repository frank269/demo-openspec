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

test("todo không gửi dueDate có dueDate=null khi tạo và khi liệt kê", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos", { method: "POST", body: JSON.stringify({ title: "việc 1" }) });
    assert.equal(r.status, 201);
    assert.equal((await r.json()).dueDate, null);
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list[0].dueDate, null);
  });
});

test("tạo todo kèm dueDate hợp lệ trả 201 và giữ nguyên ngày", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1", dueDate: "2026-03-01" }),
    });
    assert.equal(r.status, 201);
    assert.equal((await r.json()).dueDate, "2026-03-01");
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list[0].dueDate, "2026-03-01");
  });
});

test("dueDate sai định dạng bị từ chối 400 và không tạo todo", async () => {
  await withServer(async (base) => {
    for (const dueDate of ["01/03/2026", "2026-3-1", "2026-03-01T00:00:00Z", ""]) {
      const r = await fetch(base + "/todos", {
        method: "POST",
        body: JSON.stringify({ title: "việc 1", dueDate }),
      });
      assert.equal(r.status, 400, `dueDate=${JSON.stringify(dueDate)} phải bị từ chối`);
    }
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list.length, 0);
  });
});

test("dueDate là ngày không tồn tại bị từ chối 400 và không tạo todo", async () => {
  await withServer(async (base) => {
    for (const dueDate of ["2026-02-30", "2026-13-01", "2026-00-10", "2026-04-31"]) {
      const r = await fetch(base + "/todos", {
        method: "POST",
        body: JSON.stringify({ title: "việc 1", dueDate }),
      });
      assert.equal(r.status, 400, `dueDate=${dueDate} phải bị từ chối`);
    }
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list.length, 0);
  });
});

test("năm nhuận: 2028-02-29 hợp lệ, 2026-02-29 thì không", async () => {
  await withServer(async (base) => {
    const ok = await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc nhuận", dueDate: "2028-02-29" }),
    });
    assert.equal(ok.status, 201);
    const bad = await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc sai", dueDate: "2026-02-29" }),
    });
    assert.equal(bad.status, 400);
  });
});

test("PATCH done=true trả 200, todo có done=true và GET /todos phản ánh trạng thái mới", async () => {
  await withServer(async (base) => {
    const created = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1" }),
    })).json();
    assert.equal(created.done, false);
    const r = await fetch(`${base}/todos/${created.id}`, {
      method: "PATCH",
      body: JSON.stringify({ done: true }),
    });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).done, true);
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list[0].done, true);
  });
});

test("PATCH done=false trả todo về done=false", async () => {
  await withServer(async (base) => {
    const created = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1" }),
    })).json();
    await fetch(`${base}/todos/${created.id}`, { method: "PATCH", body: JSON.stringify({ done: true }) });
    const r = await fetch(`${base}/todos/${created.id}`, { method: "PATCH", body: JSON.stringify({ done: false }) });
    assert.equal(r.status, 200);
    assert.equal((await r.json()).done, false);
  });
});

test("PATCH id không tồn tại trả 404", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos/999", { method: "PATCH", body: JSON.stringify({ done: true }) });
    assert.equal(r.status, 404);
  });
});

test("PATCH done không phải boolean hoặc thiếu trả 400 và todo giữ nguyên trạng thái", async () => {
  await withServer(async (base) => {
    const created = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1" }),
    })).json();
    for (const body of [{ done: "yes" }, { done: 1 }, {}, "không phải json"]) {
      const raw = typeof body === "string" ? body : JSON.stringify(body);
      const r = await fetch(`${base}/todos/${created.id}`, { method: "PATCH", body: raw });
      assert.equal(r.status, 400, `body=${raw} phải bị từ chối`);
    }
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list[0].done, false);
  });
});

test("DELETE todo trả 204, thân rỗng và GET /todos không còn todo đó", async () => {
  await withServer(async (base) => {
    const t1 = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1", dueDate: "2026-03-01" }),
    })).json();
    const t2 = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 2" }),
    })).json();
    const r = await fetch(`${base}/todos/${t1.id}`, { method: "DELETE" });
    assert.equal(r.status, 204);
    assert.equal(await r.text(), "");
    const list = await (await fetch(base + "/todos")).json();
    assert.equal(list.length, 1);
    assert.equal(list[0].id, t2.id);
    assert.equal(list[0].title, "việc 2");
    assert.equal(list[0].dueDate, null);
  });
});

test("DELETE id không tồn tại trả 404", async () => {
  await withServer(async (base) => {
    const r = await fetch(base + "/todos/999", { method: "DELETE" });
    assert.equal(r.status, 404);
  });
});

test("DELETE lần hai cùng id trả 404", async () => {
  await withServer(async (base) => {
    const created = await (await fetch(base + "/todos", {
      method: "POST",
      body: JSON.stringify({ title: "việc 1" }),
    })).json();
    const lan1 = await fetch(`${base}/todos/${created.id}`, { method: "DELETE" });
    assert.equal(lan1.status, 204);
    const lan2 = await fetch(`${base}/todos/${created.id}`, { method: "DELETE" });
    assert.equal(lan2.status, 404);
  });
});
