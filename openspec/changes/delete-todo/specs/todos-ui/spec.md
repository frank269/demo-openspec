# Spec Delta

## ADDED Requirements

### Requirement: Nút xoá todo
Giao diện SHALL hiển thị một nút "Xoá" (mang thuộc tính `data-action="delete"`) cho mỗi todo.

#### Scenario: Nút xoá được render
- **WHEN** hiển thị một todo bất kỳ
- **THEN** phần tử todo chứa nút "Xoá" có `data-action="delete"`

### Requirement: Bấm nút xoá
Khi người dùng bấm nút "Xoá" của một todo, giao diện SHALL gửi `DELETE /todos/:id` với `id` của todo đó rồi nạp lại danh sách.

#### Scenario: Xoá một todo
- **WHEN** người dùng bấm nút "Xoá" của một todo đang hiển thị
- **THEN** giao diện gửi `DELETE /todos/:id` với đúng `id` của todo rồi nạp lại danh sách
