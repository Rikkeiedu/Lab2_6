// 1. Định nghĩa enum OrderStatus
// Định nghĩa các trạng thái cố định mà một đơn hàng có thể có
enum OrderStatus {
  Pending, // Đang chờ xử lý
  Shipped, // Đã giao cho đơn vị vận chuyển
  Delivered, // Đã giao hàng thành công
}

/* 
Mẹo nhỏ: Bạn cũng có thể gán giá trị chuỗi cho enum để dễ đọc hơn khi debug (String Enum)
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED"
}
*/

// 2. Tạo lớp Order sử dụng enum
class Order {
  orderId: number;
  status: OrderStatus; // Ép kiểu thuộc tính status phải thuộc tập hợp OrderStatus

  constructor(orderId: number, status: OrderStatus) {
    this.orderId = orderId;
    this.status = status;
  }

  // 3. Hàm kiểm tra trạng thái đơn hàng
  checkStatus(): void {
    if (this.status === OrderStatus.Delivered) {
      console.log(`Đơn hàng #${this.orderId}: Order finished`);
    } else if (this.status === OrderStatus.Shipped) {
      console.log(`Đơn hàng #${this.orderId}: Order is on the way`);
    } else {
      console.log(`Đơn hàng #${this.orderId}: Order is pending`);
    }
  }
}

// 4. Tạo đối tượng và chạy thử
const order1 = new Order(101, OrderStatus.Pending);
order1.checkStatus(); // In ra: Đơn hàng #101: Order is pending

const order2 = new Order(102, OrderStatus.Delivered);
order2.checkStatus(); // In ra: Đơn hàng #102: Order finished

// Cập nhật trạng thái đơn hàng 1 và kiểm tra lại
order1.status = OrderStatus.Shipped;
console.log("Cập nhật đơn hàng #101...");
order1.checkStatus();

/*
Lợi ích của Enum:
Nếu bạn thử gán một trạng thái không tồn tại: order1.status = "Cancelled"; 
TypeScript sẽ báo lỗi ngay lập tức vì "Cancelled" không thuộc OrderStatus.
*/
