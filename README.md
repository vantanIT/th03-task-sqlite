# TH03 — Ứng dụng quản lý công việc bằng SQLite

## 1. Giới thiệu
Ứng dụng quản lý công việc được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị.

## 2. Chức năng
- Thêm công việc mới.
- Hiển thị danh sách công việc.
- Sửa tên công việc.
- Xóa công việc có xác nhận.
- Tìm kiếm công việc theo tên.
- Đánh dấu công việc đã hoàn thành.
- Lưu dữ liệu bằng SQLite, hỗ trợ lưu trữ lâu dài trên thiết bị.

## 3. Công nghệ sử dụng
- React Native
- Expo
- expo-sqlite
- JavaScript

## 4. Cấu trúc dự án
- `App.js`: Giao diện và xử lý chức năng.
- `index.js`: Đăng ký ứng dụng Expo.
- `src/db/tasksDb.js`: Khởi tạo cơ sở dữ liệu và thực hiện CRUD.
- `src/components/TaskRow.js`: Hiển thị từng công việc.
- `package.json`: Khai báo các thư viện sử dụng.

## 5. Cơ sở dữ liệu
Bảng `tasks` gồm các trường:
- `id`: Mã công việc, tự động tăng.
- `title`: Tên công việc.
- `completed`: Trạng thái hoàn thành.
- `created_at`: Thời gian tạo công việc.

## 6. Kiểm thử
Ứng dụng đã chạy trên điện thoại và hiển thị danh sách công việc. Các chức năng thêm, sửa, xóa, tìm kiếm và lưu dữ liệu cần được kiểm tra đầy đủ trên thiết bị.

## 7. MÃ NGUON
https://snack.expo.dev/@vanit3010/th03-task-sqlite
