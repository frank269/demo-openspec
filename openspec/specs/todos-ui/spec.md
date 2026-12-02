# todos-ui Specification

## Purpose
Giao diện web để xem danh sách việc cần làm và thêm việc mới, hiển thị an toàn nội dung do người dùng nhập và báo lỗi khi API từ chối.

## Requirements

### Requirement: Hiển thị todo an toàn
Giao diện SHALL thoát ký tự HTML trong `title` khi hiển thị.

#### Scenario: Title có thẻ HTML
- **WHEN** todo có `title` là `<b>x</b>`
- **THEN** giao diện hiển thị đúng chuỗi đó như văn bản, không dựng thẻ

### Requirement: Thêm todo từ form
Giao diện SHALL có form thêm todo và hiển thị lỗi của API khi từ chối.

#### Scenario: Thêm thành công
- **WHEN** người dùng nhập title hợp lệ và gửi form
- **THEN** danh sách được nạp lại và form được xoá
