// BE todo: bộ nhớ trong, không phụ thuộc gói ngoài.
const http = require("http");

function validateTodo(input) {
  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (!title) return { error: "title bắt buộc" };
  if (title.length > 100) return { error: "title tối đa 100 ký tự" };
  return { value: { title } };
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
    send(404, { error: "không có" });
  });
}

module.exports = { createServer, validateTodo };
if (require.main === module) createServer().listen(process.env.PORT || 3000);
