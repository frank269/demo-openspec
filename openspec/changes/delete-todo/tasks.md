# Tasks

## 1. Backend: DELETE /todos/:id

- [x] 1.1 Thêm route `DELETE /todos/:id` trong `be/server.js`: regex `^\/todos\/(\d+)$` tách `id`, `findIndex` theo `Number(id)`; không thấy trả 404 `{ error: "không có todo" }`; thấy thì `splice(i, 1)` và trả 204 với thân rỗng (không qua helper `send`). Kiểm bằng `node --test be/` sau khi có test ở 1.2.
- [x] 1.2 Thêm ca kiểm vào `be/server.test.js`: tạo 2 todo rồi DELETE todo thứ nhất trả 204 và thân rỗng; DELETE id không tồn tại trả 404; `GET /todos` sau xoá chỉ còn todo thứ hai với dữ liệu nguyên vẹn; DELETE lần hai cùng id trả 404. Kiểm bằng `node --test be/` xanh.

## 2. Frontend: nút Xoá

- [x] 2.1 Mở rộng `renderTodo` trong `fe/app.js`: thêm `<button data-action="delete">Xoá</button>` vào cuối `<li>` cho mọi todo. Kiểm bằng `node --test fe/` sau khi có test ở 2.2.
- [x] 2.2 Thêm ca kiểm vào `fe/app.test.js`: todo bất kỳ render nút "Xoá" mang `data-action="delete"`; todo escaped title vẫn thoát đúng khi có nút. Kiểm bằng `node --test fe/` xanh.
- [x] 2.3 Thêm phần DOM trong `fe/app.js`: listener `click` uỷ quyền trên `#list`, chỉ xử lý `button[data-action="delete"]`, đọc `data-id` của `<li>` cha, gửi `DELETE /todos/:id` rồi `load()`; lỗi thì `alert`. Kiểm bằng đọc lại mã: DELETE đúng id, luôn nạp lại khi thành công.
- [x] 2.4 Chạy `make verify` và xác nhận cả `npm test` và `openspec validate --all --strict` đều xanh.

## Workflow follow-up

- Mở PR cho nhánh `agent/issue-7` với mô tả ghi rõ các bước OpenSpec đã làm.
- Archive change sau khi người review merge PR.
