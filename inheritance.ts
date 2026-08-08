// 1. Tạo lớp cha (Super class) Animal
class Animal {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  // Phương thức chung cho mọi loài động vật
  public makeSound(): void {
    console.log(`${this.name} đang tạo ra âm thanh...`);
  }
}

// 2. Tạo lớp con (Sub class) Dog kế thừa từ Animal
// Sử dụng từ khóa 'extends' để báo hiệu sự kế thừa
class Dog extends Animal {
  public breed: string; // Thêm một thuộc tính riêng của lớp Dog

  constructor(name: string, breed: string) {
    // 3. Sử dụng super()
    // super() BẮT BUỘC phải được gọi đầu tiên trong constructor của lớp con
    // Nó có tác dụng gọi lại constructor của lớp cha (Animal) để khởi tạo thuộc tính 'name'
    super(name);

    // Sau khi gọi super(), bạn mới được gán giá trị cho các thuộc tính riêng của lớp con
    this.breed = breed;
  }

  // Ghi đè (Override) lại phương thức makeSound của lớp cha cho phù hợp với Dog
  public makeSound(): void {
    console.log(`${this.name} (giống ${this.breed}) sủa: Gâu gâu!`);
  }
}

// 4. Khởi tạo đối tượng và kiểm tra
// Tạo một đối tượng từ lớp cha
const genericAnimal = new Animal("Sinh vật lạ");
genericAnimal.makeSound();

// Tạo một đối tượng từ lớp con
const myDog = new Dog("Cậu Vàng", "Shiba");
myDog.makeSound();

// Lớp con hoàn toàn có thể truy cập thuộc tính 'name' được kế thừa từ lớp cha
console.log(`Tên chú chó của tôi là: ${myDog.name}`);
