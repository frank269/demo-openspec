# Proposal

## Why

Todo hiện chỉ tạo được và xem được, không đánh dấu được việc nào đã hoàn thành, nên danh sách không phân biệt được việc còn làm với việc đã xong.

## What Changes

- Thêm `PATCH /todos/:id` nhận `{"done": true|false}` để đổi trạng thái hoàn thành của một todo.
- `id` không tồn tại trả 404; `done` thiếu hoặc không phải boolean trả 400. Trả về todo đã cập nhật.
- Todo trả về (khi tạo, khi PATCH, trong `GET /todos`) mang trường `done` kiểu boolean.
- Giao diện: mỗi todo có một checkbox; tick gọi PATCH rồi nạp lại danh sách; todo đã xong có class `done` (gạch ngang).
- Không có breaking change: các yêu cầu hiện có của `POST /todos` và `GET /todos` giữ nguyên.

## Capabilities

### New Capabilities

Không có capability mới.

### Modified Capabilities

- `todos-api`: thêm yêu cầu "Đổi trạng thái todo" (PATCH `/todos/:id`, 200/404/400); mở rộng hình dạng todo trả về có `done` boolean.
- `todos-ui`: thêm yêu cầu đánh dấu hoàn thành bằng checkbox và class `done` cho todo đã xong.

## Impact

- `be/server.js`: thêm route `PATCH /todos/:id` với kiểm tra `done` boolean và tìm theo `id`.
- `be/server.test.js`: ca kiểm đổi trạng thái, 404, 400.
- `fe/app.js`: `renderTodo` thêm checkbox và class `done`; phần DOM xử lý change trên checkbox, gọi PATCH rồi nạp lại.
- `fe/app.test.js`: ca kiểm class `done` cho todo đã xong và chưa xong.
- `fe/index.html`: thêm CSS gạch ngang cho `.done`.
- Không thêm dependency; chỉ dùng thư viện chuẩn Node và `node --test`.
