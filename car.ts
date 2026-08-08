// 1. Khởi tạo lớp Car
class Car {
  // Khai báo các thuộc tính (Properties) kèm kiểu dữ liệu
  brand: string;
  year: number;

  // 2. Hàm khởi tạo (Constructor)
  // Chạy tự động khi một đối tượng mới được tạo ra bằng từ khóa 'new'
  constructor(brand: string, year: number) {
    this.brand = brand;
    this.year = year;
  }

  // 3. Phương thức (Method)
  // Hàm này không trả về dữ liệu (void) mà chỉ in ra màn hình
  getDetails(): void {
    console.log(`Hãng xe: ${this.brand} - Năm sản xuất: ${this.year}`);
  }
}

// 4. Tạo đối tượng (Instance) từ lớp Car
const myCar = new Car("VinFast", 2024);
const anotherCar = new Car("Toyota", 2022);

// 5. Gọi phương thức để in thông tin
myCar.getDetails();
anotherCar.getDetails();
