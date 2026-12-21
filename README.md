# saucedemo-playwright

![Playwright Tests](https://github.com/thutham/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

Bộ test tự động cho web bán hàng https://www.saucedemo.com, viết bằng Playwright + TypeScript theo mô hình Page Object. Chạy trên Chromium và Firefox, tự động chạy trên GitHub Actions cho mỗi PR.

## Cài đặt (làm 1 lần)

```bash
npm install
npx playwright install chromium firefox
cp .env.example .env
```

Mở file `.env` vừa tạo và điền mật khẩu:

```
SAUCE_PASSWORD=secret_sauce
RB_USERNAME=admin
RB_PASSWORD=password123
```

File `.env` chứa bí mật nên **không commit** (đã có trong `.gitignore`). Trên CI, mật khẩu lấy từ GitHub Secrets.

## Chạy test

| Lệnh                                      | Làm gì                                                        |
| ----------------------------------------- | ------------------------------------------------------------- |
| `npm test`                                | Chạy tất cả test (Chromium + Firefox)                         |
| `npm run test:smoke`                      | Chỉ chạy bộ smoke (test có tag `@smoke`), dùng trước khi push |
| `npm run test:chromium`                   | Chạy tất cả test, chỉ trên Chromium (nhanh hơn)               |
| `npx playwright test tests/login.spec.ts` | Chạy 1 file                                                   |
| `npx playwright test -g "locked-out"`     | Chạy test có tên chứa chữ "locked-out"                        |
| `npm run test:headed`                     | Chạy và **hiện** trình duyệt                                  |
| `npm run test:ui`                         | Mở UI mode (xem từng bước, rất nên dùng khi debug)            |
| `npm run report`                          | Mở báo cáo HTML của lần chạy gần nhất                         |
| `npm run typecheck`                       | Kiểm tra lỗi TypeScript                                       |

## Cấu trúc thư mục

```
pages/              Page Object: mỗi trang 1 class, chứa locator + hành động
  BasePage.ts         lớp cha: open(), header (giỏ hàng, menu, logout)
  LoginPage.ts        trang đăng nhập
  InventoryPage.ts    trang danh sách sản phẩm
  ProductDetailPage.ts trang chi tiết sản phẩm
  CartPage.ts         giỏ hàng
  CheckoutPage.ts     các bước thanh toán
fixtures/pages.ts   tạo sẵn Page Object cho mỗi test
test-data/          dữ liệu dùng chung (user, sản phẩm, khách hàng, file đăng nhập)
tests/              file test, đuôi .spec.ts
  auth.setup.ts       đăng nhập 1 lần, lưu storageState cho các test khác
  known-bugs.spec.ts  bug đã biết của problem_user (test.fail)
bugs/               bug report
tickets/            yêu cầu công việc (giống Jira)
.github/            CI workflow + PR template
api/                API test (restful-booker), không dùng Page Object
  helper.ts           createBooking(), getToken() dùng chung cho các test
```

## Quy ước của team (bắt buộc)

1. **Test không gọi `page.getByTestId(...)` trực tiếp.** Mọi locator và thao tác nằm trong Page Object. Test chỉ gọi hàm của Page Object và `expect`.
2. **Ưu tiên `getByTestId`** (thuộc tính `data-test` của saucedemo), sau đó tới `getByRole`.
3. **Không dùng `page.waitForTimeout()`**. `expect(...)` của Playwright tự chờ.
4. **Không viết cứng** username, password, tên sản phẩm trong test. Lấy từ `test-data/`. Bí mật để trong `.env`.
5. **Mỗi test độc lập**, chạy riêng lẻ vẫn pass.
6. Tên nút trong Page Object kết thúc bằng `Btn` (ví dụ `checkoutBtn`).
7. Code comment và tên test viết bằng tiếng Anh.
8. Trước khi tạo PR: `npm run typecheck` sạch và `npm test` xanh.

## Quy trình làm ticket (giống đi làm)

```bash
git checkout main
git pull                                  # lấy code mới nhất
git checkout -b SD-116-short-name         # mỗi ticket 1 branch
# ... code ...
npm run typecheck && npm test
git add .
git commit -m "SD-116: short description"
git push -u origin SD-116-short-name
```

Sau đó trên GitHub:

1. Tạo Pull Request, title `SD-xxx: ...`, điền mô tả theo template.
2. Chờ CI xanh và reviewer review. Sửa theo comment, push tiếp lên cùng branch.
3. Merge → Delete branch.
4. Về máy: `git checkout main` + `git pull` + `git branch -d <branch>`.
