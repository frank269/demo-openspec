const test = require("node:test");
const assert = require("node:assert/strict");
const { renderTodo, todayLocal } = require("./app");

test("renderTodo thoát ký tự HTML trong title", () => {
  const html = renderTodo({ id: 1, title: "<b>x</b>" });
  assert.ok(!html.includes("<b>"));
  assert.ok(html.includes("&lt;b&gt;"));
});

test("renderTodo hiển thị dueDate cạnh tiêu đề", () => {
  const html = renderTodo({ id: 1, title: "việc 1", dueDate: "2026-03-01" }, "2026-02-01");
  assert.ok(html.includes("việc 1"));
  assert.ok(html.includes("2026-03-01"));
  assert.ok(html.includes('class="due"'));
});

test("renderTodo không hiển thị phần hạn khi dueDate là null", () => {
  const html = renderTodo({ id: 1, title: "việc 1", dueDate: null }, "2026-02-01");
  assert.ok(!html.includes("due"));
  assert.equal(html, '<li data-id="1">việc 1</li>');
});

test("renderTodo gắn class overdue khi hạn đã qua", () => {
  const html = renderTodo({ id: 1, title: "việc 1", dueDate: "2026-01-31" }, "2026-02-01");
  assert.ok(html.includes('class="due overdue"'));
});

test("renderTodo không gắn overdue khi hạn là hôm nay hoặc tương lai", () => {
  const homNay = renderTodo({ id: 1, title: "việc 1", dueDate: "2026-02-01" }, "2026-02-01");
  assert.ok(!homNay.includes("overdue"));
  assert.ok(homNay.includes('class="due"'));
  const tuongLai = renderTodo({ id: 2, title: "việc 2", dueDate: "2026-02-02" }, "2026-02-01");
  assert.ok(!tuongLai.includes("overdue"));
});

test("todayLocal trả ngày địa phương dạng YYYY-MM-DD có đệm 0", () => {
  assert.equal(todayLocal(new Date(2026, 0, 5)), "2026-01-05");
  assert.match(todayLocal(), /^\d{4}-\d{2}-\d{2}$/);
});
