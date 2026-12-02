# Spec Delta

## MODIFIED Requirements

### Requirement: Hình dạng todo trả về
Mọi todo hệ thống trả về SHALL có khoá `dueDate` (chuỗi `YYYY-MM-DD` khi người dùng đã gửi hạn chót, `null` khi không gửi) và khoá `done` kiểu boolean.

#### Scenario: Liệt kê todo không có hạn chót
- **WHEN** gửi `GET /todos` sau khi tạo todo không kèm `dueDate`
- **THEN** todo trong mảng kết quả có `dueDate` bằng `null` và `done` bằng `false`

#### Scenario: Liệt kê todo có hạn chót
- **WHEN** gửi `GET /todos` sau khi tạo todo kèm `dueDate` hợp lệ
- **THEN** todo trong mảng kết quả giữ nguyên chuỗi `dueDate` đã gửi và có `done` kiểu boolean

## ADDED Requirements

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
