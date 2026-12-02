# Tasks

## 1. Backend: xác thực và trả về dueDate

- [x] 1.1 Mở rộng `validateTodo` trong `be/server.js`: chấp nhận `dueDate` tuỳ chọn, kiểm định dạng `YYYY-MM-DD` bằng regex rồi kiểm ngày tồn tại bằng khứ hồi `Date.UTC`, trả lỗi khi sai; chuẩn hoá vắng mặt/`null` thành `null`. Kiểm bằng `node --test be/` sau khi có test ở 1.2.
- [x] 1.2 Thêm ca kiểm vào `be/server.test.js`: tạo kèm `dueDate` hợp lệ trả 201 với `dueDate` đúng; `dueDate` sai định dạng trả 400; `dueDate` là ngày không tồn tại (`2026-02-30`) trả 400; todo không gửi `dueDate` có `dueDate=null` cả khi tạo và khi `GET /todos`. Kiểm bằng `node --test be/` xanh.

## 2. Frontend: hiển thị hạn chót và đánh dấu quá hạn

- [x] 2.1 Mở rộng `renderTodo` trong `fe/app.js`: nhận tham số thứ hai `today` dạng `YYYY-MM-DD` (mặc định là ngày địa phương hiện tại), hiển thị `dueDate` trong `<span class="due">` cạnh tiêu đề, thêm class `overdue` khi `dueDate < today`, không hiển thị gì khi `dueDate` là `null`. Kiểm bằng `node --test fe/` sau khi có test ở 2.2.
- [x] 2.2 Thêm ca kiểm vào `fe/app.test.js`: hiển thị `dueDate` cạnh tiêu đề; không có phần hạn khi `dueDate=null`; có class `overdue` khi hạn trước `today` truyền vào; không có `overdue` khi hạn bằng hoặc sau `today`. Kiểm bằng `node --test fe/` xanh.
- [x] 2.3 Thêm `<input type="date" name="dueDate">` vào form trong `fe/index.html` và cho phần DOM trong `fe/app.js` gửi `dueDate` khi ô có giá trị, bỏ qua khi trống. Kiểm bằng đọc lại mã: thân yêu cầu `POST /todos` chỉ chứa `dueDate` khi ô được chọn.

## 3. Kiểm tra tổng thể

- [x] 3.1 Chạy `make verify` và xác nhận cả `npm test` và `openspec validate --all --strict` đều xanh.

## Workflow follow-up

- Mở PR cho nhánh `agent/issue-1` với mô tả ghi rõ các bước OpenSpec đã làm.
- Archive change sau khi người review merge PR.
