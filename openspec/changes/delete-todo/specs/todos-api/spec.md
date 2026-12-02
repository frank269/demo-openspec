# Spec Delta

## ADDED Requirements

### Requirement: Xoá todo
Hệ thống SHALL cho xoá một todo bằng `DELETE /todos/:id`; khi xoá thành công SHALL trả 204 và không có nội dung thân phản hồi.

#### Scenario: Xoá thành công
- **WHEN** gửi `DELETE /todos/:id` cho một todo đang tồn tại
- **THEN** trả 204 và thân phản hồi rỗng

#### Scenario: Id không tồn tại
- **WHEN** gửi `DELETE /todos/:id` với `id` không tồn tại
- **THEN** trả 404 kèm thông báo lỗi

#### Scenario: Không còn trong danh sách
- **WHEN** gửi `GET /todos` sau khi xoá một todo
- **THEN** todo đã xoá không còn trong mảng kết quả, các todo khác giữ nguyên
