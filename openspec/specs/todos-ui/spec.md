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
Giao diện SHALL có form thêm todo gồm ô tiêu đề và ô chọn ngày cho hạn chót, và hiển thị lỗi của API khi từ chối.

#### Scenario: Thêm thành công
- **WHEN** người dùng nhập title hợp lệ và gửi form
- **THEN** danh sách được nạp lại và form được xoá

#### Scenario: Thêm kèm hạn chót
- **WHEN** người dùng chọn ngày ở ô hạn chót rồi gửi form
- **THEN** giao diện gửi ngày đó làm `dueDate` trong yêu cầu tạo todo

#### Scenario: Không chọn hạn chót
- **WHEN** người dùng để trống ô hạn chót rồi gửi form
- **THEN** giao diện không gửi `dueDate`, và todo được tạo không có hạn chót

### Requirement: Hiển thị hạn chót
Giao diện SHALL hiển thị hạn chót bên cạnh tiêu đề của todo khi todo có `dueDate`, và không hiển thị gì thêm khi `dueDate` là `null`.

#### Scenario: Todo có hạn chót
- **WHEN** todo có `dueDate` là `2026-03-01`
- **THEN** giao diện hiển thị chuỗi `2026-03-01` cạnh tiêu đề

#### Scenario: Todo không có hạn chót
- **WHEN** todo có `dueDate` là `null`
- **THEN** giao diện chỉ hiển thị tiêu đề, không có phần hạn chót

### Requirement: Đánh dấu todo quá hạn
Giao diện SHALL gắn class `overdue` cho phần hạn chót khi hạn đã qua so với ngày hiện tại, để tô đỏ hạn đó.

#### Scenario: Hạn đã qua
- **WHEN** todo có `dueDate` là ngày trước ngày hiện tại
- **THEN** phần hạn chót mang class `overdue`

#### Scenario: Hạn là hôm nay hoặc tương lai
- **WHEN** todo có `dueDate` là ngày hiện tại hoặc một ngày sau đó
- **THEN** phần hạn chót không mang class `overdue`

### Requirement: Đánh dấu todo hoàn thành
Giao diện SHALL hiển thị một checkbox cho mỗi todo, và khi người dùng đổi trạng thái checkbox SHALL gửi `PATCH /todos/:id` với `done` bằng trạng thái mới rồi nạp lại danh sách.

#### Scenario: Tick checkbox
- **WHEN** người dùng tick checkbox của một todo chưa hoàn thành
- **THEN** giao diện gửi `PATCH /todos/:id` với `{"done": true}` và nạp lại danh sách

#### Scenario: Bỏ tick checkbox
- **WHEN** người dùng bỏ tick checkbox của một todo đã hoàn thành
- **THEN** giao diện gửi `PATCH /todos/:id` với `{"done": false}` và nạp lại danh sách

### Requirement: Hiển thị todo đã hoàn thành
Giao diện SHALL gắn class `done` cho phần tử todo khi `done` là `true`, và không gắn khi `done` là `false`.

#### Scenario: Todo đã hoàn thành
- **WHEN** todo có `done` là `true`
- **THEN** phần tử todo mang class `done`

#### Scenario: Todo chưa hoàn thành
- **WHEN** todo có `done` là `false`
- **THEN** phần tử todo không mang class `done`
