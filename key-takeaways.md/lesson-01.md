# Lessons Learned - Automation Testing

> Ghi chú các bài học, kinh nghiệm, tips & tricks trong quá trình làm automation testing

---

## Tháng 10/2025

### ✅ Lesson #1: Getting started with Playwright

**Ngày học**: 14/10/2025  
__1. Git & GitHub__

Cấu hình Git:
- Config username (tên người dùng): `git config --global user.name “<tên bạn>”`
- Config email (địa chỉ email): `git config --global user.email “<email của bạn>”`
- Config branch default (nhánh mặc định): `git config --global init.defaultBranch main`

__2. Kết nối với GitHub__

_2.1. Tạo SSH key_

SSH key là cặp khóa bảo mật dùng để xác thực danh tính giữa máy của bạn và máy chủ (ví dụ: GitHub, GitLab, hoặc VPS) mà không cần nhập mật khẩu mỗi lần kết nối.

SSH key gồm 2 thành phần:

| Thành phần | Địa chỉ lưu | Mục đích |
|------------|-------------|----------|
| id_rsa (private key) | Trên máy tính (bí mật) | Dùng để chứng minh danh tính |
| id_rsa.pub (public key) | Trên server | Dùng để xác nhận và cho phép truy cập |

Lệnh tạo SSH Keys: `ssh-keygen -t rsa -b 4096 -C "youremail@example.com"`

Sau khi generate SSH key thì kết nối thêm vào github:
- Lấy nội dung ssh key: **cat ~/.ssh/id_rsa.pub**
- Truy cập: https://github.com/settings/ssh/new để thêm ssh key

__3. Cài đặt Playwright__

- Tạo thư mục: demo-1
- Mở thư mục bằng VS Code
- Mở terminal lên
- Chạy lệnh: `npm init playwright@latest` và liên tục gõ “enter” cho đến khi hoàn thành
- Run code mẫu
