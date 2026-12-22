# Giới thiệu NexaCore (Công ty TNHH VE247)

- **Thương hiệu**: NexaCore
- **Đơn vị chủ quản**: Công ty TNHH VE247 (Việt Nam)
- **Mã số thuế (MST)**: 0110759456
- **Lưu ý phân biệt**: NexaCore này trực thuộc Công ty TNHH VE247 tại Việt Nam, không liên quan đến các doanh nghiệp khác ở nước ngoài có cùng tên NexaCore.

## Giá trị cốt lõi
NexaCore phát triển các engine kiểm tra luật và ràng buộc thời gian thực cho doanh nghiệp và tổ chức.
- **Tách luật khỏi mã nguồn**: Người phụ trách nghiệp vụ đọc và cập nhật quy định dễ dàng, không cần chờ sửa code hay phát hành lại phần mềm.
- **Đổi luật không dừng hệ thống**: Quy định mới có hiệu lực ngay trong khi hệ thống vẫn đang xử lý yêu cầu, tránh gián đoạn vận hành.
- **Quyết định kèm lý do rõ ràng**: Mỗi trường hợp từ chối hoặc không đạt đều chỉ rõ điều kiện nào vi phạm để người vận hành hoặc người dùng cuối xử lý ngay.
- **Tốc độ dưới 1 mili giây**: Các engine đều xử lý trong thời gian rất nhanh (từ mức nano giây đến dưới 0,3 ms trong phòng thử nghiệm).

## Quy trình hoạt động tổng quan
1. **Viết luật**: Các điều kiện kết hợp bằng VÀ, HOẶC, KHÔNG, tách riêng khỏi mã nguồn.
2. **Cập nhật không gián đoạn**: Luật mới được nạp và áp dụng ngay khi hệ thống đang phục vụ.
3. **Kiểm tra đúng phạm vi**: Hệ thống chỉ đối chiếu nhóm quy tắc liên quan tới từng tình huống, giữ phản hồi nhanh kể cả khi kho luật lớn.
4. **Trả quyết định kèm lý do**: Người vận hành biết ngay điều kiện nào đạt hoặc chưa đạt.

## Sáu giải pháp trọng tâm

### 1. Xếp lịch cảng biển, sân bay, nhà máy chip
- **Đường dẫn VI**: `/giai-phap/xep-lich-cang-bien-san-bay`
- **Đường dẫn EN**: `/en/solutions/port-airport-scheduling`
- **Bài toán**: Xếp tàu vào cầu, máy bay vào bãi đỗ hoặc điều phối công đoạn nhà máy phải thỏa hàng chục ràng buộc cùng lúc (độ sâu luồng theo thủy triều, mớn nước, hàng nguy hiểm/bãi cách ly, tải trọng cầu/cẩu, thời tiết, giãn cách chuyến bay).
- **Cách hoạt động & hiệu quả**: Kiểm tra đồng thời nhiều ràng buộc trong một lần xét, báo đầy đủ mọi vi phạm kèm lý do để phát hiện xung đột sớm và giảm sai sót thủ công.
- **Số liệu phòng thử nghiệm**: Tra cứu dưới `0,1 ms` trên `100.000` luật; thông lượng `10.000–50.000` yêu cầu/giây.
- **Chạy thử (Pilot)**: `4–6 tuần`, tìm đơn vị vận hành cảng, sân bay hoặc nhà máy. Chạy song song trên lịch vận hành 1 tuần (có thể ẩn danh), không cần thay hệ thống hiện tại.
- **Lưu ý**: Hiện kiểm tra tính hợp lệ và giải thích vi phạm (chưa tự tìm phương án tối ưu; có thể ghép với bộ tối ưu bên ngoài).

### 2. Đăng ký học phần (Đại học)
- **Đường dẫn VI**: `/giai-phap/kiem-tra-dang-ky-hoc-phan`
- **Đường dẫn EN**: `/en/solutions/course-enrolment-rules`
- **Bài toán**: Đầu học kỳ hàng nghìn sinh viên đăng ký cùng lúc với nhiều quy chế (môn tiên quyết, diện miễn, giới hạn tín chỉ, môn loại trừ). Khi quy chế nằm cứng trong code, mỗi lần đổi quy định rất chậm và dễ lỗi.
- **Cách hoạt động & hiệu quả**: Phòng học vụ tự cấu hình quy chế, áp dụng ngay không tắt máy chủ; sinh viên thấy rõ lý do bằng tiếng Việt nếu chưa đủ điều kiện, giảm tải hỏi đáp cho phòng học vụ.
- **Số liệu phòng thử nghiệm**: Dưới `0,1 ms` mỗi yêu cầu; trên `10.000` yêu cầu/giây; thử `1.000` sinh viên đồng thời đạt `0` vi phạm.
- **Chạy thử (Pilot)**: `4–6 tuần`, tìm trường đại học hoặc phòng học vụ. Chạy song song qua API trong một đợt đăng ký mà không thay hệ thống quản lý đào tạo đang dùng.

### 3. Phân lát cắt mạng 6G tại trạm phát
- **Đường dẫn VI**: `/giai-phap/phan-lat-cat-mang-6g`
- **Đường dẫn EN**: `/en/solutions/6g-network-slicing`
- **Bài toán**: Một trạm phát phục vụ cùng lúc xe tự lái, phẫu thuật từ xa, video và cảm biến với mức ưu tiên khác nhau trong ngân sách thời gian rất chặt (dưới `500 ns`).
- **Cách hoạt động & hiệu quả**: Phân loại từng gói tin vào đúng lát cắt ưu tiên với độ trễ cực thấp, cho phép nhà mạng đổi chính sách ngay khi trạm đang chạy mà không gián đoạn lưu lượng.
- **Số liệu phòng thử nghiệm**: `31,6 ns` (4 điều kiện), `94,7 ns` (24 điều kiện), `498,5 ns` (84 điều kiện); tải cao đồng thời `40,3 triệu gói/giây`, `0` lỗi dữ liệu.
- **Chạy thử (Pilot)**: `4–8 tuần`, tìm nhóm có testbed mạng hoặc phần mềm mô phỏng để chạy song song và đối chiếu với bộ lập lịch hiện có.

### 4. Gateway hợp nhất (API Gateway & cân bằng tải)
- **Đường dẫn VI**: `/giai-phap/api-gateway-hop-nhat`
- **Đường dẫn EN**: `/en/solutions/unified-api-gateway`
- **Bài toán**: Hạ tầng backend thường phải ghép nhiều lớp trung gian (máy chủ web, API gateway, bộ điều phối) làm độ trễ và chi phí máy chủ cộng dồn.
- **Cách hoạt động & hiệu quả**: Gộp tiếp nhận yêu cầu, kiểm tra quyền (IP, vai trò, khung giờ), giới hạn tốc độ, cân bằng tải và tự điều chỉnh bản sao vào một lớp xử lý thống nhất, giảm số tầng trung gian và chi phí hạ tầng.
- **Số liệu phòng thử nghiệm**: Độ trễ trung bình `~1,12 µs` mỗi yêu cầu; thông lượng `~1 triệu yêu cầu/giây` (kịch bản 1 triệu yêu cầu liên tiếp).
- **Chạy thử (Pilot)**: `2–4 tuần`, tìm đội platform, DevOps hoặc startup SaaS. Chạy song song với `5–10%` lưu lượng thật mà không cần sửa code dịch vụ phía sau. (Hiện đặt sau lớp xử lý TLS nếu dùng HTTPS).

### 5. Điều khiển phân tán cho nhà máy hóa chất (và trạm xử lý nước thải)
- **Đường dẫn VI**: `/giai-phap/dieu-khien-phan-tan-nha-may-hoa-chat`
- **Đường dẫn EN**: `/en/solutions/distributed-plant-control`
- **Bài toán**: Điều khiển tập trung dễ gây gián đoạn toàn dây chuyền hoặc dừng khẩn cấp khi bộ điều khiển trung tâm gặp sự cố.
- **Cách hoạt động & hiệu quả**: Chia giám sát và điều khiển cho nhiều agent phối hợp độc lập. Khi một điểm mất tín hiệu hoặc van gặp tắc nghẽn, agent kế cận tự tiếp quản và điều hướng dòng chảy để duy trì vận hành ổn định. Áp dụng được cho cả trạm xử lý nước thải.
- **Số liệu mô phỏng**: Dưới `0,3 ms` mỗi bước quyết định; duy trì ổn định trong mô phỏng ngay cả khi một agent dừng hoặc đường truyền nội bộ chập chờn.
- **Chạy thử (Pilot)**: `4–8 tuần`, tìm nhà máy hóa chất hoặc trạm xử lý nước thải cung cấp sơ đồ quy trình và `1–4 tuần` dữ liệu vận hành để hiệu chỉnh và so sánh với bộ điều khiển hiện tại.

### 6. Tìm vật liệu theo tính chất mong muốn (Thiết kế ngược)
- **Đường dẫn VI**: `/giai-phap/tim-vat-lieu-theo-tinh-chat`
- **Đường dẫn EN**: `/en/solutions/materials-inverse-design`
- **Bài toán**: Tìm vật liệu mới thường phải đoán công thức rồi thử sai thủ công, tốn nhiều tuần đến nhiều tháng cho mỗi vòng.
- **Cách hoạt động & hiệu quả**: Người dùng nhập trực tiếp tính chất mục tiêu (độ bền, độ cứng, chống ăn mòn). Hệ thống sàng lọc qua `3 lớp` để loại sớm phương án không khả thi và đề xuất công thức kèm quy trình phù hợp với thiết bị lò sẵn có của nhà máy, giúp rút ngắn chu kỳ R&D. (Không thay thế bước kiểm chứng trong phòng thí nghiệm).
- **Phạm vi hiện tại**: Tập trung đầy đủ nhất vào nhóm thép không gỉ/thép hợp kim; đã có quy trình mẫu cho hợp kim hàng không và polymer sinh học.
- **Chạy thử (Pilot)**: `4–6 tuần`, tìm nhóm tính toán vật liệu thử trên `5–10` hợp kim đã biết tính chất để đánh giá khả năng tìm lại công thức.

## Trang giải thích khái niệm
- **Engine luật là gì (VI)**: `/engine-luat-la-gi`
- **What is a rule engine (EN)**: `/en/what-is-a-rule-engine`

## Chương trình chạy thử (Pilot)
- Tất cả các giải pháp hiện đã chạy trên dữ liệu mô phỏng hoặc trong phòng thử nghiệm và đang mở chương trình **chạy thử 2–8 tuần** cùng doanh nghiệp/đối tác, đa phần **chạy song song** với hệ thống đang dùng nên không ảnh hưởng vận hành hiện tại.
- Nếu khách hàng muốn trao đổi chi tiết về **chạy thử, báo giá, tích hợp riêng hoặc bảo mật/NDA**, hãy mời khách để lại **Họ tên, Đơn vị (nếu có), Email hoặc SĐT/Zalo, và tóm tắt bài toán/dữ liệu hiện có** để đội ngũ NexaCore liên hệ trực tiếp.
