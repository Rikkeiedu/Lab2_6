// 1. Tạo lớp trừu tượng (Abstract Class) bằng từ khóa 'abstract'
abstract class PaymentMethod {
  // Phương thức trừu tượng: Chỉ khai báo tên và kiểu dữ liệu trả về, KHÔNG viết nội dung hàm.
  // Bất kỳ lớp con nào kế thừa cũng BẮT BUỘC phải tự viết nội dung cho hàm này.
  abstract processPayment(amount: number): void;

  // Lưu ý: Lớp trừu tượng vẫn có thể chứa các hàm bình thường (đã có sẵn nội dung)
  public printReceipt(): void {
    console.log("Biên lai đã được in.");
  }
}

// 2. Tạo lớp cụ thể CreditCardPayment kế thừa từ PaymentMethod
class CreditCardPayment extends PaymentMethod {
  // BẮT BUỘC phải triển khai logic cho hàm processPayment
  public processPayment(amount: number): void {
    console.log(`[Credit Card] Đang kết nối tới cổng thanh toán ngân hàng...`);
    console.log(
      `[Credit Card] Xử lý thanh toán thành công số tiền: ${amount} VNĐ.`,
    );
  }
}

// 3. Tạo lớp cụ thể PaypalPayment kế thừa từ PaymentMethod
class PaypalPayment extends PaymentMethod {
  // BẮT BUỘC phải triển khai logic cho hàm processPayment
  public processPayment(amount: number): void {
    console.log(`[PayPal] Đang chuyển hướng tới tài khoản PayPal...`);
    console.log(`[PayPal] Xử lý thanh toán thành công số tiền: ${amount} VNĐ.`);
  }
}

// 4. Khởi tạo đối tượng và kiểm tra
// LƯU Ý: Không thể khởi tạo trực tiếp một đối tượng từ lớp trừu tượng
// const method = new PaymentMethod(); // Lỗi: Cannot create an instance of an abstract class.

const creditPayment = new CreditCardPayment();
creditPayment.processPayment(500000);
creditPayment.printReceipt(); // Dùng lại hàm chung của lớp cha

console.log("----------------------------");

const paypalPayment = new PaypalPayment();
paypalPayment.processPayment(200000);
paypalPayment.printReceipt(); // Dùng lại hàm chung của lớp cha
