# Lê Trọng Ngọc Hồ — B2B Portfolio (`letrongngocho.cv`)

Website Portfolio cá nhân theo phong cách Executive B2B, hỗ trợ song ngữ Việt/Anh, Light/Dark mode, in CV A4 và biểu mẫu định tuyến hợp tác thông minh.

## Cấu trúc dự án (VS Code)

```text
letrongngocho-portfolio/
├── index.html          # Cấu trúc HTML ngữ nghĩa chính
├── css/styles.css      # Design tokens, Light/Dark mode, hiệu ứng & chế độ in CV
├── js/data.js          # Toàn bộ nội dung (chỉnh sửa thông tin tại đây)
├── js/app.js           # Xử lý tương tác (bộ lọc, modal, song ngữ, biểu mẫu)
├── assets/             # Thư mục chứa ảnh chân dung / tài liệu đính kèm
├── vercel.json         # Cấu hình headers & cleanUrls cho Vercel
└── .vscode/            # Cấu hình Live Server chạy localhost trên Chrome
```

## Quy trình làm việc với VS Code → Localhost → GitHub → Vercel

1. **Mở dự án trong VS Code**: Chọn `File -> Open Folder...` và mở thư mục `letrongngocho-portfolio`.
2. **Chỉnh sửa nội dung**: Hầu hết nội dung (email, điện thoại, dịch vụ, kinh nghiệm, dự án, kỹ năng) nằm tập trung trong `js/data.js`.
3. **Chạy thử trên Localhost**: Nhấn nút **Go Live** ở thanh trạng thái góc dưới bên phải VS Code (extension *Live Server* đã được cài sẵn) để mở xem trực tiếp trên Chrome (`http://127.0.0.1:5500`).
4. **Đồng bộ lên GitHub & Vercel**:
   - Nếu cài **Git for Windows** (`https://git-scm.com/downloads/win`), bạn có thể commit và push trực tiếp từ tab **Source Control** trong VS Code.
   - Vercel sẽ tự động phát hiện commit mới trên nhánh `main` và deploy lại website lên tên miền `letrongngocho.cv`.
