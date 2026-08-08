// 1. Khởi tạo lớp Employee
class Employee {
  // Khai báo thuộc tính public: Có thể truy cập từ bất cứ đâu
  public name: string;

  // Khai báo thuộc tính private: Chỉ được phép truy cập từ bên trong nội bộ lớp này
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  // 2. Phương thức in thông tin
  // Phương thức này nằm TRONG lớp, nên nó có quyền truy cập this.salary
  public printInfo(): void {
    console.log(`Nhân viên: ${this.name} - Mức lương: ${this.salary} VNĐ`);
  }
}

// Tạo đối tượng mới
const emp1 = new Employee("Trần Văn C", 15000000);

// In thông tin hợp lệ thông qua phương thức (không gọi trực tiếp salary)
emp1.printInfo();

// Truy cập hợp lệ vào thuộc tính public
console.log("Tên nhân viên (truy cập public):", emp1.name);

// 3. Cố tình truy cập thuộc tính private từ BÊN NGOÀI lớp
console.log(emp1.salary); // Lỗi sẽ xuất hiện ở dòng này
