# Proposal

## Why

Todo hiện chỉ tạo, xem và đánh dấu hoàn thành được; không có cách nào bỏ một việc khỏi danh sách, nên danh sách ngày càng dài và không phản ánh những việc đã bỏ.

## What Changes

- Thêm `DELETE /todos/:id`: xoá một todo. Thành công trả 204 không có nội dung; `id` không tồn tại trả 404.
- Todo bị xoá không còn xuất hiện trong `GET /todos`.
- Giao diện: mỗi todo có nút "Xoá" với `data-action="delete"`; bấm nút gửi `DELETE /todos/:id` rồi nạp lại danh sách.
- Không có breaking change: các yêu cầu hiện có của `POST /todos`, `GET /todos`, `PATCH /todos/:id` giữ nguyên.

## Capabilities

### New Capabilities

Không có capability mới.

### Modified Capabilities

- `todos-api`: thêm yêu cầu "Xoá todo" (`DELETE /todos/:id`, 204 không nội dung, 404 khi `id` không tồn tại, todo bị xoá không còn trong `GET /todos`).
- `todos-ui`: thêm yêu cầu nút "Xoá" cho mỗi todo (`data-action="delete"`), bấm gửi DELETE rồi nạp lại danh sách.

## Impact

- `be/server.js`: thêm route `DELETE /todos/:id` theo đúng regex `id` đang dùng của PATCH; dùng `Array.prototype.splice` để xoá khỏi mảng bộ nhớ.
- `be/server.test.js`: ca kiểm xoá được (204, không nội dung), 404 khi id không tồn tại, và không còn trong `GET /todos` sau khi xoá.
- `fe/app.js`: `renderTodo` thêm nút `<button data-action="delete">Xoá</button>`; phần DOM lắng nghe sự kiện `click` uỷ quyền trên `#list`, gửi DELETE rồi `load()`.
- `fe/app.test.js`: ca kiểm nút xoá được render cho mỗi todo.
- Không thêm dependency; chỉ dùng thư viện chuẩn Node và `node --test`.
