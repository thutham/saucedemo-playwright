B1.
- Khai báo sai
+ Number -> number
B2:
không sử dụng expect mà đổi thành await this.page.waitForURL(/inventory-item\.html/);
B3:
Sort trên chính chuỗi ban đầu -> so sánh không còn ý nghĩa
const prices = await inventoryPage.getAllPrices();
const sorted = [...prices].sort((a, b) => a - b);
expect(prices).toEqual(sorted);
B4:
B5:
.env remove /
B6:
git checkout main
git pull

