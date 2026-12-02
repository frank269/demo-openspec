# Design

## Context

BE là `http.createServer` thuần với dữ liệu trong bộ nhớ (`be/server.js`); các route hiện có khớp `req.method` + `req.url` nguyên văn. FE là tệp tĩnh `fe/index.html` + `fe/app.js`, render chuỗi HTML qua `renderTodo`. See proposal.md cho motivation.

Vấn đề định tuyến: URL của PATCH là `/todos/1` dạng tham số, không khớp được bằng so sánh nguyên văn như các route hiện có. Cần một bước tách `:id`.

## Goals / Non-Goals

**Goals:**

- `PATCH /todos/:id` đổi `done`, trả todo đã cập nhật; 404 khi không có `id`, 400 khi `done` không phải boolean.
- Todo ở mọi đường trả về mang `done` boolean (tạo ra với `false`).
- FE: checkbox mỗi todo, tick gọi PATCH rồi nạp lại; todo đã xong có class `done`.

**Non-Goals:**

- Không thêm xoá/sửa title, không sắp xếp lại danh sách, không lưu trữ bền vững.
- Không đổi hành vi các yêu cầu hiện có của `POST /todos` và `GET /todos`.

## Decisions

- **Định tuyến PATCH bằng regex trên `req.url`**: `^\/todos\/(\d+)$` với `method === "PATCH"`. Lý do: giữ phong cách hiện tại (if/return, không framework); regex bắt nhóm `id`, tự loại path lạ như `/todos/1/x`. Phương án khác (cấu trúc router chung) là quá mức cần thiết cho một route.
- **Chỉ chấp nhận `done` boolean, không ép kiểu**: `typeof input.done === "boolean"` là điều kiện duy nhất, thiếu trường hoặc `"yes"`/`1` đều 400. Lý do: khớp đúng yêu cầu issue, tránh ngầm hiểu kiểu dữ liệu người dùng gửi. Thân yêu cầu JSON sai cú pháp vẫn trả 400 như POST hiện có.
- **Ghi đè trực tiếp `todo.done` trên phần tử trong mảng `todos`**: tìm bằng `Number(id)` so `t.id`, gán rồi trả bản thân todo. Lý do: dữ liệu là mảng bộ nhớ, không cần bản sao. Không đổi `title`/`dueDate` trong PATCH — chỉ `done` thuộc phạm vi change này.
- **FE: `onchange` trên checkbox trong `<li data-id>`**: `renderTodo` thêm `<input type="checkbox" ...>` trước tiêu đề, lắng nghe sự kiện `change` uỷ quyền trên `#list`, đọc `data-id` của `<li>` cha, gửi PATCH với `e.target.checked` rồi `load()`. Lý do: uỷ quyền một listener cho cả danh sách, không gắn listener lại sau mỗi lần nạp. Phần thuần `renderTodo` chỉ thêm thuộc tính `checked` khi `done` và class `done` trên `<li>` — phần này test được bằng node; phần gắn listener nằm trong khối DOM.
- **Class `done` trên `<li>` và CSS gạch ngang**: `li.done { text-decoration: line-through; }` trong `fe/index.html`. Lý do: một dòng CSS, không cần framework.

## Risks / Trade-offs

- [Dữ liệu bộ nhớ mất khi restart] → đã là giới hạn hiện có của demo, không thay đổi trong change này.
- [PATCH chỉ nhận `id` dạng số] → id luôn do server sinh từ `nextId++`, nên `Number(id)` so sánh an toàn; path không phải số rơi vào nhánh 404.
- [Checkbox render dựa trên `done` từ server] → nếu API trả thiếu `done` (lỗi hồi quy BE), checkbox sẽ không chọn sẵn; ca kiểm BE về `done=false` lúc tạo và sau PATCH giúp bắt sớm.
