// 3. Cố tình thêm thuộc tính không có trong interface User
const invalidUser: User = {
  id: 2,
  name: "Trần Văn B",
  email: "tranvanb@example.com",
  age: 25, // Lỗi sẽ xuất hiện ở dòng này
};
