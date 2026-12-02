# Proposal

## Why

Người dùng không thể ghi lại thời điểm một việc cần hoàn thành, nên không phân biệt được việc đã quá hạn với việc còn thời gian. Thêm hạn chót là bước nhỏ nhất để danh sách todo trở nên hữu ích cho việc ưu tiên.

## What Changes

- `POST /todos` nhận thêm trường tuỳ chọn `dueDate` dạng `YYYY-MM-DD`.
- Nếu `dueDate` có mặt nhưng sai định dạng, hoặc đúng định dạng nhưng là ngày không tồn tại trên lịch (ví dụ `2026-02-30`), API trả 400 kèm thông báo lỗi.
- Todo trả về (và trong `GET /todos`) luôn có khoá `dueDate`: giá trị chuỗi khi người dùng gửi, `null` khi không gửi.
- Giao diện hiển thị hạn chót bên cạnh tiêu đề todo, và gắn class `overdue` khi hạn đã qua so với ngày hiện tại.
- Form thêm todo có thêm ô chọn ngày cho hạn chót.
- Không có breaking change: `dueDate` tuỳ chọn, todo cũ không gửi trường này vẫn hợp lệ.

## Capabilities

### New Capabilities

Không có capability mới.

### Modified Capabilities

- `todos-api`: yêu cầu "Tạo todo" mở rộng để chấp nhận và xác thực `dueDate`; hình dạng todo trả về có thêm `dueDate`.
- `todos-ui`: thêm yêu cầu hiển thị hạn chót và đánh dấu quá hạn; yêu cầu form mở rộng để gửi được `dueDate`.

## Impact

- `be/server.js`: `validateTodo` xác thực `dueDate`; todo tạo ra mang thêm trường này.
- `be/server.test.js`: ca kiểm hợp lệ, sai định dạng, ngày không tồn tại.
- `fe/app.js`: `renderTodo` hiển thị hạn và class `overdue`; phần DOM gửi `dueDate` từ form.
- `fe/app.test.js`: ca kiểm hiển thị hạn và ca kiểm quá hạn.
- `fe/index.html`: thêm `input type="date"` vào form.
- Không thêm dependency; chỉ dùng thư viện chuẩn Node và `node --test`.
