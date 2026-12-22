# Kho tri thức cho Chatbot AI NexaCore

Mọi file `.md` hoặc `.txt` đặt trong thư mục `knowledge/` này (ngoại trừ `README.md`) sẽ được chatbot AI tự động đọc và sử dụng để trả lời khách hàng.

## Cách bổ sung tài liệu mới
1. Tạo một file mới đặt tên theo thứ tự, ví dụ:
   - `02-trien-khai-va-bao-mat.md`
   - `03-cau-hoi-thuong-gap-bo-sung.md`
   - `04-quy-trinh-chay-thu.md`
2. Viết nội dung rõ ràng bằng Markdown (tiêu đề, gạch đầu dòng, câu hỏi–trả lời).
3. Lưu lại file — hệ thống sẽ tự động nạp nội dung mới trong vòng vài giây (không cần sửa code).

## Lưu ý bảo mật nội dung
- **Không** đưa thông tin mật, mã nguồn lõi hoặc chi tiết kỹ thuật sâu (deeptech) mà bạn không muốn khách hàng biết vào thư mục này.
- Nếu chạy bằng Docker và muốn cập nhật tài liệu mà không cần build lại image, bạn có thể mount thư mục này vào `/app/knowledge`.
