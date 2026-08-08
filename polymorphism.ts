// 1. Tạo lớp cha Shape (Hình học)
class Shape {
  // Phương thức chung để tính diện tích, mặc định trả về 0
  public calculateArea(): number {
    console.log("Đang tính diện tích của một hình chưa xác định...");
    return 0;
  }
}

// 2. Tạo lớp con Circle (Hình tròn) kế thừa từ Shape
class Circle extends Shape {
  public radius: number; // Bán kính

  constructor(radius: number) {
    super(); // Bắt buộc gọi super() để khởi tạo lớp cha
    this.radius = radius;
  }

  // Ghi đè (Override) phương thức calculateArea của lớp cha
  public calculateArea(): number {
    console.log("Đang tính diện tích Hình Tròn:");
    // Công thức: Pi * r * r
    return Math.PI * this.radius * this.radius;
  }
}

// 3. Tạo lớp con Rectangle (Hình chữ nhật) kế thừa từ Shape
class Rectangle extends Shape {
  public width: number; // Chiều rộng
  public height: number; // Chiều dài

  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  // Ghi đè (Override) phương thức calculateArea của lớp cha
  public calculateArea(): number {
    console.log("Đang tính diện tích Hình Chữ Nhật:");
    // Công thức: dài * rộng
    return this.width * this.height;
  }
}

// 4. Khởi tạo đối tượng và kiểm tra Tính Đa Hình
const genericShape = new Shape();
console.log("Diện tích:", genericShape.calculateArea());
console.log("-----------------------");

const myCircle = new Circle(5);
console.log("Diện tích:", myCircle.calculateArea());
console.log("-----------------------");

const myRectangle = new Rectangle(4, 6);
console.log("Diện tích:", myRectangle.calculateArea());
