# QuickTools Hub — Hướng dẫn Deploy 0đ & Gắn Kiếm Tiền

## 1. Deploy miễn phí lên GitHub Pages (0đ)
1. Tạo repo mới trên GitHub (ví dụ `quicktools-hub`, chế độ Public).
2. Chạy lệnh trong thư mục `D:\PassiveIncome\quicktools-hub`:
   ```powershell
   git remote add origin https://github.com/<username>/quicktools-hub.git
   git branch -M main
   git push -u origin main
   ```
3. Vào **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
4. Sau 1–2 phút, web sẽ chạy tại `https://<username>.github.io/quicktools-hub/`.

*(Hoặc deploy lên **Cloudflare Pages** kết nối thẳng repo GitHub để có CDN nhanh hơn + domain miễn phí `.pages.dev`).*

## 2. Gắn kênh kiếm tiền thụ động
- **Google AdSense / EthicalAds:** Thay các thẻ `<div class="ad-slot">...</div>` bằng mã quảng cáo của bạn sau khi có domain & traffic.
- **Sản phẩm số (Gumroad / Ko-fi):** Đổi link `#pro-pack` trong `index.html` thành link bán bộ **Offline Bundle / Developer Templates** của bạn.
- **SEO Google Search Console:** Cập nhật domain thật vào `robots.txt` và `sitemap.xml`, rồi submit `sitemap.xml` lên Google Search Console.
