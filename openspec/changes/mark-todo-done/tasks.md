# Tasks

## 1. Backend: PATCH /todos/:id

- [x] 1.1 Thêm route `PATCH /todos/:id` trong `be/server.js`: regex `^\/todos\/(\d+)$` tách `id`, đọc thân JSON, kiểm `done` là boolean (thiếu hoặc sai kiểu trả 400), tìm todo theo `Number(id)` (không thấy trả 404), gán `todo.done` và trả 200 kèm todo. Kiểm bằng `node --test be/` sau khi có test ở 1.2.
- [x] 1.2 Thêm ca kiểm vào `be/server.test.js`: tạo todo rồi PATCH `{"done": true}` trả 200 với `done=true`; PATCH `{"done": false}` trả về `done=false`; PATCH id không tồn tại trả 404; PATCH `done` là `"yes"`/số/thiếu trả 400 và todo giữ nguyên trạng thái; `GET /todos` sau PATCH phản ánh trạng thái mới. Kiểm bằng `node --test be/` xanh.

## 2. Frontend: checkbox và class done

- [x] 2.1 Mở rộng `renderTodo` trong `fe/app.js`: thêm checkbox với thuộc tính `checked` khi `todo.done` là truthy, gắn class `done` trên `<li>` khi `done` là truthy. Kiểm bằng `node --test fe/` sau khi có test ở 2.2.
- [x] 2.2 Thêm ca kiểm vào `fe/app.test.js`: todo `done=true` render `<li class="done">` với checkbox `checked`; todo `done=false` không có class `done` và checkbox không chọn sẵn. Kiểm bằng `node --test fe/` xanh.
- [x] 2.3 Thêm phần DOM trong `fe/app.js`: lắng nghe sự kiện `change` uỷ quyền trên `#list`, đọc `data-id` của `<li>` cha, gửi `PATCH /todos/:id` với `{"done": e.target.checked}` rồi `load()`; thêm CSS `li.done { text-decoration: line-through; }` vào `fe/index.html`. Kiểm bằng đọc lại mã: PATCH đúng id và đúng giá trị checked.
- [x] 2.4 Chạy `make verify` và xác nhận cả `npm test` và `openspec validate --all --strict` đều xanh.

## Workflow follow-up

- Mở PR cho nhánh `agent/issue-4` với mô tả ghi rõ các bước OpenSpec đã làm.
- Archive change sau khi người review merge PR.
