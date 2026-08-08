// 1. Union Type (Kiểu kết hợp)
// Biến result có thể chứa giá trị là chuỗi (string) HOẶC số (number)
let result: string | number;

// Gán giá trị là số
result = 200;
console.log("Kết quả (dạng số):", result);

// Gán lại giá trị là chuỗi (TypeScript vẫn cho phép)
result = "Thao tác thành công";
console.log("Kết quả (dạng chuỗi):", result);

/* 
Nếu bạn thử gán một kiểu dữ liệu khác, ví dụ: result = true; 
TypeScript sẽ lập tức báo lỗi: Type 'boolean' is not assignable to type 'string | number'.
*/

// 2. Tuple (Mảng có độ dài và cấu trúc cố định)
// Biến httpResponse là một mảng bắt buộc có đúng 2 phần tử:
// Phần tử đầu tiên là số (number), phần tử thứ hai là chuỗi (string)
let httpResponse: [number, string];

// Gán giá trị mẫu
httpResponse = [404, "Not Found"];
console.log("HTTP Response:", httpResponse);

// Truy xuất từng phần tử trong Tuple
console.log("Mã lỗi:", httpResponse[0]); // 404
console.log("Thông điệp:", httpResponse[1]); // "Not Found"

/*
Lưu ý về lỗi với Tuple:
- Nếu gán sai thứ tự: httpResponse = ["Not Found", 404]; -> LỖI
- Nếu gán thừa/thiếu phần tử: httpResponse = [404]; -> LỖI
*/
