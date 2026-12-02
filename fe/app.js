// FE todo: phần thuần (renderTodo) để test được bằng node; phần DOM chỉ chạy trong trình duyệt.
function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Ngày địa phương hôm nay dạng YYYY-MM-DD (có đệm 0 để so sánh chuỗi đúng).
function todayLocal(d = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function renderTodo(todo, today = todayLocal()) {
  const safe = escapeHtml(todo.title);
  const box = `<input type="checkbox" data-done${todo.done ? " checked" : ""}>`;
  const li = todo.done ? ` class="done"` : "";
  let due = "";
  if (todo.dueDate) {
    const cls = todo.dueDate < today ? "due overdue" : "due";
    due = ` <span class="${cls}">${escapeHtml(todo.dueDate)}</span>`;
  }
  return `<li data-id="${todo.id}"${li}>${box} ${safe}${due} <button data-action="delete">Xoá</button></li>`;
}

if (typeof module !== "undefined") module.exports = { renderTodo, todayLocal };

if (typeof document !== "undefined") {
  const list = document.getElementById("list");
  const form = document.getElementById("form");
  async function load() {
    const todos = await (await fetch("/todos")).json();
    const today = todayLocal();
    list.innerHTML = todos.map((t) => renderTodo(t, today)).join("");
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = form.elements.title.value;
    const dueDate = form.elements.dueDate.value;
    const body = dueDate ? { title, dueDate } : { title };
    const r = await fetch("/todos", { method: "POST", body: JSON.stringify(body) });
    if (r.ok) { form.reset(); load(); } else { alert((await r.json()).error); }
  });
  list.addEventListener("change", async (e) => {
    if (!e.target.matches("input[data-done]")) return;
    const id = e.target.closest("li").dataset.id;
    const r = await fetch(`/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ done: e.target.checked }),
    });
    if (r.ok) load(); else { alert((await r.json()).error); e.target.checked = !e.target.checked; }
  });
  list.addEventListener("click", async (e) => {
    if (!e.target.matches('button[data-action="delete"]')) return;
    const id = e.target.closest("li").dataset.id;
    const r = await fetch(`/todos/${id}`, { method: "DELETE" });
    if (r.ok) load(); else alert((await r.json()).error);
  });
  load();
}
