// BE todo: bộ nhớ trong, không phụ thuộc gói ngoài.
const http = require("http");

const DUE_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// Ngày đúng dạng YYYY-MM-DD và tồn tại trên lịch. Kiểm khứ hồi qua Date.UTC
// vì JS tự cuộn ngày quá biên (2026-02-30 -> 2026-03-02).
function isValidDueDate(s) {
  if (!DUE_DATE_RE.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function validateTodo(input) {
  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (!title) return { error: "title bắt buộc" };
  if (title.length > 100) return { error: "title tối đa 100 ký tự" };
  let dueDate = null;
  if (input.dueDate !== undefined && input.dueDate !== null) {
    if (typeof input.dueDate !== "string" || !isValidDueDate(input.dueDate)) {
      return { error: "dueDate phải là ngày hợp lệ dạng YYYY-MM-DD" };
    }
    dueDate = input.dueDate;
  }
  return { value: { title, dueDate } };
}

function createServer() {
  const todos = [];
  let nextId = 1;
  return http.createServer((req, res) => {
    const send = (code, body) => {
      res.writeHead(code, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    if (req.method === "GET" && req.url === "/todos") return send(200, todos);
    if (req.method === "POST" && req.url === "/todos") {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        let input;
        try { input = JSON.parse(raw || "{}"); } catch { return send(400, { error: "JSON sai" }); }
        const r = validateTodo(input);
        if (r.error) return send(400, { error: r.error });
        const todo = { id: nextId++, done: false, ...r.value };
        todos.push(todo);
        send(201, todo);
      });
      return;
    }
    const m = req.method === "PATCH" && req.url.match(/^\/todos\/(\d+)$/);
    if (m) {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => {
        let input;
        try { input = JSON.parse(raw || "{}"); } catch { return send(400, { error: "JSON sai" }); }
        if (typeof input.done !== "boolean") return send(400, { error: "done phải là boolean" });
        const todo = todos.find((t) => t.id === Number(m[1]));
        if (!todo) return send(404, { error: "không có todo" });
        todo.done = input.done;
        send(200, todo);
      });
      return;
    }
    if (req.method === "DELETE" && req.url.match(/^\/todos\/(\d+)$/)) {
      const id = Number(req.url.match(/^\/todos\/(\d+)$/)[1]);
      const i = todos.findIndex((t) => t.id === id);
      if (i === -1) return send(404, { error: "không có todo" });
      todos.splice(i, 1);
      res.writeHead(204);
      res.end();
      return;
    }
    send(404, { error: "không có" });
  });
}

module.exports = { createServer, validateTodo, isValidDueDate };
if (require.main === module) createServer().listen(process.env.PORT || 3000);
