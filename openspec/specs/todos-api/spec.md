# todos-api Specification

## Purpose
API quản lý danh sách việc cần làm của người dùng: tạo mới một việc với tiêu đề hợp lệ và liệt kê toàn bộ các việc đã tạo.

## Requirements

### Requirement: Tạo todo
Hệ thống SHALL cho tạo todo bằng `POST /todos` với `title` không rỗng và tối đa 100 ký tự.

#### Scenario: Tạo hợp lệ
- **WHEN** gửi `POST /todos` với `{"title":"việc 1"}`
- **THEN** trả 201 và todo có `id`, `title`, `done=false`

#### Scenario: Title rỗng
- **WHEN** gửi `POST /todos` với `title` rỗng hoặc chỉ có khoảng trắng
- **THEN** trả 400 kèm thông báo lỗi

### Requirement: Liệt kê todo
Hệ thống SHALL trả toàn bộ todo bằng `GET /todos`.

#### Scenario: Liệt kê
- **WHEN** gửi `GET /todos`
- **THEN** trả 200 và mảng todo theo thứ tự tạo
