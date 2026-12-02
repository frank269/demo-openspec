# todos-api Specification

## Purpose
API quản lý danh sách việc cần làm của người dùng: tạo mới một việc với tiêu đề hợp lệ và liệt kê toàn bộ các việc đã tạo.

## Requirements

### Requirement: Tạo todo
Hệ thống SHALL cho tạo todo bằng `POST /todos` với `title` không rỗng và tối đa 100 ký tự, và tuỳ chọn `dueDate` dạng `YYYY-MM-DD`.

#### Scenario: Tạo hợp lệ
- **WHEN** gửi `POST /todos` với `{"title":"việc 1"}`
- **THEN** trả 201 và todo có `id`, `title`, `done=false`, `dueDate=null`

#### Scenario: Title rỗng
- **WHEN** gửi `POST /todos` với `title` rỗng hoặc chỉ có khoảng trắng
- **THEN** trả 400 kèm thông báo lỗi

#### Scenario: Tạo kèm hạn chót hợp lệ
- **WHEN** gửi `POST /todos` với `{"title":"việc 1","dueDate":"2026-03-01"}`
- **THEN** trả 201 và todo có `dueDate` đúng bằng `"2026-03-01"`

#### Scenario: dueDate sai định dạng
- **WHEN** gửi `POST /todos` với `dueDate` không theo dạng `YYYY-MM-DD` (ví dụ `"01/03/2026"` hoặc `"2026-3-1"`)
- **THEN** trả 400 kèm thông báo lỗi và không tạo todo

#### Scenario: dueDate là ngày không tồn tại
- **WHEN** gửi `POST /todos` với `dueDate` đúng dạng nhưng không tồn tại trên lịch (ví dụ `"2026-02-30"`)
- **THEN** trả 400 kèm thông báo lỗi và không tạo todo

### Requirement: Liệt kê todo
Hệ thống SHALL trả toàn bộ todo bằng `GET /todos`.

#### Scenario: Liệt kê
- **WHEN** gửi `GET /todos`
- **THEN** trả 200 và mảng todo theo thứ tự tạo

### Requirement: Hình dạng todo trả về
Mọi todo hệ thống trả về SHALL có khoá `dueDate` (chuỗi `YYYY-MM-DD` khi người dùng đã gửi hạn chót, `null` khi không gửi) và khoá `done` kiểu boolean.

#### Scenario: Liệt kê todo không có hạn chót
- **WHEN** gửi `GET /todos` sau khi tạo todo không kèm `dueDate`
- **THEN** todo trong mảng kết quả có `dueDate` bằng `null` và `done` bằng `false`

#### Scenario: Liệt kê todo có hạn chót
- **WHEN** gửi `GET /todos` sau khi tạo todo kèm `dueDate` hợp lệ
- **THEN** todo trong mảng kết quả giữ nguyên chuỗi `dueDate` đã gửi và có `done` kiểu boolean

### Requirement: Đổi trạng thái todo
Hệ thống SHALL cho đổi trạng thái hoàn thành của một todo bằng `PATCH /todos/:id` với `{"done": true|false}`, và trả về todo sau khi đã cập nhật.

#### Scenario: Đổi done thành true
- **WHEN** gửi `PATCH /todos/:id` với `{"done": true}` cho một todo đang tồn tại
- **THEN** trả 200 và todo có `done` bằng `true`

#### Scenario: Đổi done thành false
- **WHEN** gửi `PATCH /todos/:id` với `{"done": false}` cho một todo đã đánh dấu hoàn thành
- **THEN** trả 200 và todo có `done` bằng `false`

#### Scenario: Id không tồn tại
- **WHEN** gửi `PATCH /todos/:id` với `id` không tồn tại
- **THEN** trả 404 kèm thông báo lỗi

#### Scenario: done không phải boolean
- **WHEN** gửi `PATCH /todos/:id` với `done` là `"yes"` hoặc thiếu trường `done`
- **THEN** trả 400 kèm thông báo lỗi và todo giữ nguyên trạng thái
