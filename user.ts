// 1. Định nghĩa interface User
interface User {
  id: number;
  name: string;
  email: string;
}

// 2. Tạo đối tượng newUser tuân thủ chặt chẽ interface trên
const newUser: User = {
  id: 1,
  name: "Nguyễn Văn A",
  email: "nguyenvana@example.com",
};

console.log(newUser);
