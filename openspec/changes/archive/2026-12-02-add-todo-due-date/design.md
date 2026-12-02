# Design

## Context

Động lực: xem `proposal.md` - Why.

Ràng buộc hiện có:
- BE là `be/server.js` dùng `http` của Node, lưu todo trong bộ nhớ, xác thực tập trung ở `validateTodo(input)`.
- FE tách phần thuần `renderTodo(todo)` (test được bằng `node --test`) khỏi phần DOM chỉ chạy trong trình duyệt; test FE gọi trực tiếp `renderTodo`.
- Không được thêm dependency ngoài `@fission-ai/openspec`, nên không có thư viện ngày tháng; chỉ dùng `Date` chuẩn.
- Test chạy bằng `node --test be/ fe/`, không có DOM giả, nên phần kiểm được phải là hàm thuần trả chuỗi HTML.

## Goals / Non-Goals

**Goals:**
- Xác thực `dueDate` chặt chẽ và tất định, không phụ thuộc múi giờ hay thời điểm chạy test.
- Giữ `renderTodo` thuần và kiểm được cả trường hợp quá hạn mà không cần giả lập đồng hồ hệ thống.
- Giữ nguyên hình dạng hàm và cấu trúc tệp hiện có; chỉ mở rộng.

**Non-Goals:**
- Không hỗ trợ giờ/phút, múi giờ, hay chuỗi ISO đầy đủ - chỉ ngày dạng `YYYY-MM-DD`.
- Không sửa `dueDate` sau khi tạo (không có `PATCH`/`PUT` trong phạm vi này).
- Không sắp xếp hay lọc danh sách theo hạn chót.

## Decisions

**1. Xác thực `dueDate` bằng regex cộng kiểm tra khứ hồi qua `Date.UTC`.**
Regex `^\d{4}-\d{2}-\d{2}$` chặn sai định dạng, nhưng không chặn được `2026-02-30`. Vì vậy sau regex, dựng ngày bằng `Date.UTC(y, m - 1, d)` rồi so lại ba thành phần năm/tháng/ngày với số đã tách; lệch nghĩa là ngày không tồn tại trên lịch (JS tự cuộn `2026-02-30` thành `2026-03-02`).
*Thay thế đã cân nhắc:* `new Date("2026-02-30")` trả `Invalid Date` ở một số runtime nhưng cuộn ngày ở runtime khác - không tất định, nên bỏ. Dùng `Date.UTC` thay vì `new Date(y, m, d)` để tránh lệ thuộc múi giờ máy chạy.

**2. `dueDate` không gửi thì chuẩn hoá thành `null`, không phải bỏ khoá.**
Spec yêu cầu mọi todo trả về đều có khoá `dueDate`. Chuẩn hoá ngay trong `validateTodo` để `server.js` chỉ việc trải `...r.value`, giữ nguyên dòng tạo todo hiện tại.
*Thay thế đã cân nhắc:* để khoá vắng mặt khi không gửi - FE sẽ phải phân biệt `undefined` với `null`, và client cũ/mới đọc không nhất quán.

**3. Coi `dueDate` không phải chuỗi là lỗi 400, nhưng `null`/vắng mặt là "không có hạn".**
`{"dueDate": null}` và không gửi khoá là cùng một ý định, nên cả hai cho `null`. Còn số hay object là dữ liệu sai thật sự, trả 400 cùng thông báo như sai định dạng.

**4. `renderTodo(todo, today)` nhận ngày hiện tại làm tham số tuỳ chọn, mặc định là hôm nay.**
Quá hạn phụ thuộc "hôm nay", nên nếu `renderTodo` tự đọc đồng hồ thì test sẽ phải chọn ngày cố định trong quá khứ/tương lai và sẽ mục theo thời gian. Cho `today` là tham số thứ hai dạng chuỗi `YYYY-MM-DD`, mặc định sinh từ ngày địa phương của người dùng, giúp test truyền ngày tất định.
*Thay thế đã cân nhắc:* giả lập `Date` toàn cục trong test - rườm rà và dễ rò rỉ giữa các ca kiểm.

**5. So sánh quá hạn bằng so sánh chuỗi.**
Vì cả `dueDate` và `today` đều là `YYYY-MM-DD` có đệm 0, so sánh từ điển `dueDate < today` tương đương so sánh ngày. Không cần dựng `Date`, không có rủi ro múi giờ. Hạn bằng hôm nay không phải quá hạn.

**6. Hạn chót hiển thị trong `<span class="due">`, thêm `overdue` khi quá hạn.**
Lớp `due` để định kiểu chung, `overdue` đúng như spec yêu cầu để tô đỏ. Ngày vẫn đi qua cùng hàm thoát ký tự HTML như `title` dù định dạng đã được BE xác thực, vì `renderTodo` cũng có thể nhận dữ liệu chưa qua BE.

## Risks / Trade-offs

- `dueDate` chỉ được xác thực ở BE; FE có thể nhận dữ liệu lạ nếu gọi trực tiếp API khác → `renderTodo` thoát ký tự mọi giá trị trước khi nhúng vào HTML.
- "Hôm nay" lấy theo ngày địa phương của trình duyệt, nên người dùng khác múi giờ có thể thấy trạng thái quá hạn lệch nhau một ngày → chấp nhận: hạn chót không mang giờ, và đây là hành vi người dùng mong đợi hơn so với dùng UTC.
- So sánh chuỗi chỉ đúng khi cả hai phía đều là `YYYY-MM-DD` đã đệm 0 → đảm bảo bằng xác thực ở BE và hàm sinh `today` tự đệm 0.
