const test = require("node:test");
const assert = require("node:assert/strict");
const { renderTodo } = require("./app");

test("renderTodo thoát ký tự HTML trong title", () => {
  const html = renderTodo({ id: 1, title: "<b>x</b>" });
  assert.ok(!html.includes("<b>"));
  assert.ok(html.includes("&lt;b&gt;"));
});
