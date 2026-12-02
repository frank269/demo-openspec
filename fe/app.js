// FE todo: phần thuần (renderTodo) để test được bằng node; phần DOM chỉ chạy trong trình duyệt.
function renderTodo(todo) {
  const safe = String(todo.title).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return `<li data-id="${todo.id}">${safe}</li>`;
}

if (typeof module !== "undefined") module.exports = { renderTodo };

if (typeof document !== "undefined") {
  const list = document.getElementById("list");
  const form = document.getElementById("form");
  async function load() {
    const todos = await (await fetch("/todos")).json();
    list.innerHTML = todos.map(renderTodo).join("");
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = form.elements.title.value;
    const r = await fetch("/todos", { method: "POST", body: JSON.stringify({ title }) });
    if (r.ok) { form.reset(); load(); } else { alert((await r.json()).error); }
  });
  load();
}
