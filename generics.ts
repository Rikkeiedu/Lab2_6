// 1. Hàm Generic
// <T> là tham số kiểu (Type Variable). Nó đóng vai trò như một biến giữ chỗ cho kiểu dữ liệu.
// Khi bạn gọi hàm, T sẽ được thay thế bằng một kiểu cụ thể (như string, number...).
function identity<T>(arg: T): T {
  return arg;
}

// Gọi hàm identity với các kiểu dữ liệu khác nhau
// Truyền kiểu 'string' cho T
const textResult = identity<string>("Xin chào Generics!");
console.log("Kết quả chuỗi:", textResult);

// Truyền kiểu 'number' cho T
const numberResult = identity<number>(2026);
console.log("Kết quả số:", numberResult);

/* 
Mẹo: Bạn có thể bỏ qua <type> khi gọi hàm, TypeScript đủ thông minh để tự suy luận:
const inferredResult = identity(true); // T tự động được hiểu là boolean
*/

console.log("----------------------------");

// 2. Interface Generic
// Interface Box nhận vào một kiểu T bất kỳ và áp dụng kiểu đó cho thuộc tính 'content'
interface Box<T> {
  content: T;
}

// Khởi tạo đối tượng Box chứa kiểu number
const numberBox: Box<number> = {
  content: 500,
};
console.log("Hộp chứa số:", numberBox.content);

// Khởi tạo đối tượng Box chứa kiểu string
const stringBox: Box<string> = {
  content: "Món quà bí mật",
};
console.log("Hộp chứa chuỗi:", stringBox.content);

// Nếu bạn cố tình gán sai kiểu, TypeScript sẽ báo lỗi ngay lập tức:
// const errorBox: Box<number> = { content: "Chữ" }; // Lỗi: Type 'string' is not assignable to type 'number'.
