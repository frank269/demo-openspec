# Design

## Context

BE là `http.createServer` thuần với dữ liệu trong mảng bộ nhớ (`be/server.js`); PATCH đã tách `id` bằng regex `^\/todos\/(\d+)$`. FE là tệp tĩnh render chuỗi HTML qua `renderTodo`, phần DOM dùng uỷ quyền sự kiện trên `#list` (đã có listener `change` cho checkbox). See proposal.md cho motivation.

## Goals / Non-Goals

**Goals:**

- `DELETE /todos/:id`: 204 không nội dung khi xoá được; 404 khi `id` không tồn tại; todo bị xoá không còn trong `GET /todos`.
- FE: mỗi todo một nút "Xoá" với `data-action="delete"`; bấm gửi DELETE rồi `load()`.

**Non-Goals:**

- Không xoá hàng loạt, không thùng rác/hoàn tác, không confirm dialog.
- Không đổi hành vi `POST /todos`, `GET /todos`, `PATCH /todos/:id`.

## Decisions

- **Định tuyến DELETE bằng cùng regex của PATCH**: `req.method === "DELETE"` && `req.url.match(/^\/todos\/(\d+)$/)` đặt trước nhánh 404 cuối. Lý do: giữ phong cách if/return hiện có, tái dùng cách tách `id` đã kiểm chứng; path không phải số rơi vào 404 chung.
- **Tìm theo chỉ số rồi `splice`**: `const i = todos.findIndex((t) => t.id === Number(id))`; `i === -1` trả 404 kèm `{ error: "không có todo" }` như PATCH; ngược lại `todos.splice(i, 1)`. Lý do: xoá thật khỏi mảng để `GET /todos` phản ánh ngay, không cần cờ `deleted`.
- **204 trả thân rỗng, không JSON**: một nhánh `res.writeHead(204); res.end();` riêng, không dùng helper `send` (helper luôn ghi `content-type` và chuỗi JSON). Lý do: đúng ngữ nghĩa 204 — client không đọc thân.
- **Không tái dùng `id` đã xoá**: `nextId` chỉ tăng, không giảm sau xoá. Lý do: tránh hai todo khác thời điểm trùng `id`.
- **FE: nút trong `renderTodo`, xử lý qua `click` uỷ quyền**: `renderTodo` thêm `<button data-action="delete">Xoá</button>` cuối `<li>`; phần DOM thêm listener `click` trên `#list`, chỉ xử lý khi `e.target.matches('button[data-action="delete"]')`, đọc `data-id` của `<li>` cha, gửi DELETE rồi `load()`. Lý do: giống cơ chế uỷ quyền `change` đã có, một listener cho cả danh sách; nút nằm trong chuỗi render nên test thuần `renderTodo` kiểm được.
- **Lỗi DELETE (404) chỉ alert**: giữ mẫu hiện có của PATCH — `alert` thông báo lỗi, không rollback gì vì nút bấm không mang trạng thái.

## Risks / Trade-offs

- [Bấm nhầm mất todo không hoàn tác được] → chấp nhận cho demo, Non-Goal không làm confirm/undo; issue không yêu cầu.
- [`id` không phải số như `/todos/abc`] → không khớp regex, rơi vào 404 chung `{ error: "không có" }` — nhất quán với PATCH hiện có.
- [Dữ liệu bộ nhớ mất khi restart] → giới hạn hiện có của demo, không thay đổi.
