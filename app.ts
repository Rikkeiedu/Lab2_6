// app.ts

// 1. Khai báo các biến với kiểu dữ liệu cơ bản
let studentName: string = "Nguyễn Văn A";
let studentAge: number = 22;
let isEnrolled: boolean = true;

// 2. Khai báo mảng chỉ chứa các chuỗi (string array)
// Cách 1: Dùng string[]
let skills: string[] = ["JavaScript", "TypeScript", "React"];

// Cách 2: Dùng Generic Array<string> (Tùy chọn thêm để biết)
// let skills: Array<string> = ["JavaScript", "TypeScript", "React"];

// In ra để kiểm tra
console.log("Tên:", studentName);
console.log("Tuổi:", studentAge);
console.log("Đã nhập học:", isEnrolled);
console.log("Kỹ năng:", skills);
