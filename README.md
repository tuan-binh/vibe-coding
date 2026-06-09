# Portfolio Nguyễn Thanh Bình - Java Backend Developer Intern

Đây là một trang web portfolio cá nhân (CV trực tuyến) được xây dựng dành cho vị trí **Java Backend Developer Intern**. Trang web giới thiệu về thông tin cá nhân, kỹ năng, lộ trình học vấn, và các dự án cá nhân tiêu biểu.

Dự án sử dụng các công nghệ:
- HTML5
- CSS3 (Vanilla CSS, CSS Variables, Animations)
- JavaScript (Vanilla JS, DOM Manipulation)
- [Vite](https://vitejs.dev/) - Frontend Tooling siêu tốc.

## 🚀 Tính năng nổi bật

- Giao diện hiện đại, chuyên nghiệp, ứng dụng hiệu ứng Glassmorphism.
- Hỗ trợ chuyển đổi chủ đề Sáng/Tối (Dark/Light Mode).
- Thiết kế tương thích đa nền tảng (Responsive Design).
- Hiệu ứng xuất hiện nội dung (Scroll reveal animations) và cuộn trang mượt mà (Smooth scrolling).

## 🛠️ Cài đặt & Chạy dự án

Dự án này sử dụng Vite làm development server và bundler. Bạn cần có Node.js trên máy tính để chạy.

### Yêu cầu hệ thống:
- [Node.js](https://nodejs.org/) (phiên bản 18+ trở lên).

### Các bước thực hiện:

1. **Mở terminal (Command Prompt, PowerShell hoặc Terminal trong VS Code) tại thư mục dự án.**

2. **Cài đặt các gói phụ thuộc (Dependencies):**
   ```bash
   npm install
   ```

3. **Khởi chạy Development Server:**
   ```bash
   npm run dev
   ```
   Sau khi chạy lệnh này, terminal sẽ hiển thị một đường dẫn cục bộ (Local URL), thường là `http://localhost:5173/`. Bạn hãy mở trình duyệt web và truy cập vào đường dẫn này để xem trang web. Bất kỳ thay đổi nào trong code cũng sẽ được cập nhật tự động (Hot Module Replacement).

## 📦 Đóng gói để triển khai (Build for Production)

Khi bạn muốn xuất dự án để đưa lên hosting (như Vercel, Netlify, GitHub Pages), sử dụng lệnh sau:

```bash
npm run build
```

Lệnh này sẽ tạo ra một thư mục `dist` chứa các tệp tĩnh (HTML, CSS, JS đã được tối ưu hóa, nén dung lượng). Bạn chỉ cần upload toàn bộ nội dung trong thư mục `dist` này lên server hoặc hosting của bạn.

Để xem trước bản build hoạt động như thế nào ở môi trường local:

```bash
npm run preview
```

## 📁 Cấu trúc thư mục

```text
test_ide_antigravity/
├── assets/         # Thư mục chứa hình ảnh dự án (avatar, ảnh screenshot...)
├── dist/           # Thư mục chứa code đã được build sẵn sàng deploy (sinh ra khi chạy npm run build)
├── node_modules/   # Thư mục chứa các thư viện npm (sinh ra khi chạy npm install)
├── index.html      # Tệp giao diện chính
├── package.json    # Cấu hình dự án & thông tin dependencies (như vite)
├── script.js       # Tệp xử lý logic JavaScript (Hiệu ứng, Theme toggle, Modal, Typing...)
└── style.css       # Tệp định dạng CSS của toàn bộ trang web
```
