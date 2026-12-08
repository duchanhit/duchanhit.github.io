# Portfolio – Hoang Duc Hanh

Trang portfolio tĩnh, không cần build. Mở `index.html` bằng trình duyệt là chạy.

## Cấu trúc

```
portfolio/
├── index.html              Nội dung trang (About, Experience, Projects, Tech stack, Contact)
├── css/
│   └── style.css           Toàn bộ giao diện, màu sắc (biến CSS ở đầu file), chế độ sáng/tối
├── js/
│   ├── main.js             Hiệu ứng: mạng nơ-ron 3D, nghiêng thẻ, khung nhận diện, gõ chữ, cuộn
│   └── background.js       Nền chuyển động (các khung nhận diện trôi)
└── assets/
    ├── favicon.svg
    └── images/
        └── hoang-duc-hanh.jpg   Ảnh đại diện
```

Thư viện three.js được tải từ CDN (cdnjs) nên cần có mạng khi xem trang.

## Việc cần kiểm tra trong `index.html`

- Nội dung lấy từ CV: kiểm tra lại số liệu, ngày tháng và tên dự án trước khi công khai.
- Số điện thoại chưa được đưa lên trang. Nếu muốn, thêm vào phần Contact trong `index.html`.

## Deploy lên GitHub Pages

1. Tạo repo tên `duchanhit.github.io` trên GitHub.
2. Đẩy toàn bộ nội dung thư mục này lên nhánh `main` (file `index.html` phải nằm ở gốc repo).
3. Vào Settings > Pages, chọn nguồn là nhánh `main`, thư mục `/ (root)`.
4. Sau ít phút trang chạy tại `https://duchanhit.github.io`.
