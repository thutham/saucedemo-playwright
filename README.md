# saucedemo-playwright

Bộ test tự động cho web bán hàng https://www.saucedemo.com, viết bằng Playwright + TypeScript theo mô hình Page Object.

## Cài đặt (làm 1 lần)

```bash
npm install
npx playwright install chromium firefox
```

## Chạy test

| Lệnh | Làm gì |
|---|---|
| `npm test` | Chạy tất cả test (Chromium + Firefox) |
| `npm run test:smoke` | Chỉ chạy bộ smoke (test có tag `@smoke`), dùng trước khi push |
| `npm run test:chromium` | Chạy tất cả test, chỉ trên Chromium (nhanh hơn) |
| `npx playwright test tests/login.spec.ts` | Chạy 1 file |
| `npx playwright test -g "bị khóa"` | Chạy test có tên chứa chữ "bị khóa" |
| `npm run test:headed` | Chạy và **hiện** trình duyệt |
| `npm run test:ui` | Mở giao diện UI mode (xem từng bước, rất nên dùng khi học) |
| `npm run report` | Mở báo cáo HTML của lần chạy gần nhất |
| `npm run typecheck` | Kiểm tra lỗi TypeScript |

## Cấu trúc thư mục

```
pages/          Page Object: mỗi trang 1 class, chứa locator + hành động
  BasePage.ts     lớp cha: open(), header (giỏ hàng)
  LoginPage.ts    trang đăng nhập
  InventoryPage.ts trang danh sách sản phẩm
fixtures/       tạo sẵn Page Object cho mỗi test
test-data/      dữ liệu dùng chung (user, password, tên sản phẩm)
tests/          file test, đuôi .spec.ts
tickets/        yêu cầu công việc (giống Jira)
```

## Quy ước của team (bắt buộc)

1. **Test không gọi `page.getByTestId(...)` trực tiếp.** Mọi locator và thao tác nằm trong Page Object. Test chỉ gọi hàm của Page Object và `expect`.
2. **Ưu tiên `getByTestId`** (thuộc tính `data-test` của saucedemo), sau đó tới `getByRole`.
3. **Không dùng `page.waitForTimeout()`**. `expect(...)` của Playwright tự chờ.
4. **Không viết cứng** username, password, tên sản phẩm trong test. Lấy từ `test-data/`.
5. **Mỗi test độc lập**, chạy riêng lẻ vẫn pass.
6. Trước khi nộp: `npm run typecheck` sạch và `npm test` xanh.

## Quy trình làm ticket (giống đi làm)

```bash
git switch main
git switch -c SD-101-login-validation   # mỗi ticket 1 branch
# ... code ...
npm run typecheck && npm test
git add .
git commit -m "SD-101: add login validation tests"
git switch main
git merge SD-101-login-validation
```
