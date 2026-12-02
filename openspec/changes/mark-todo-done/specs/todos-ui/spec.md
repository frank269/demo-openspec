# Spec Delta

## ADDED Requirements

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
