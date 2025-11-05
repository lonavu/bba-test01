# Lessons Learned - Automation Testing

> Ghi chú các bài học, kinh nghiệm, tips & tricks trong quá trình làm automation testing

---

## Tháng 10/2025

### ✅ Lesson #4: Javascript (continue)

**Ngày học**: 25/10/2025  
__1. JavaScript - Phạm vi của biến__

Có 3 loại phạm vi mà biến có thể truy cập:
- **Global Scope** (Toàn cục): Biến được khai báo bên ngoài mọi hàm hoặc khối sẽ có phạm vi toàn cục
    ````typescript
    var globalVar = "Tôi là biến toàn cục";
    let globalLet = "Tôi cũng là biến toàn cục";

    function testFunction() {
        console.log(globalVar); // Truy cập được
        console.log(globalLet); // Truy cập được
    }
    ````
- **Function scope** (Hàm): Các biến được khai báo bằng ``var``, ``let``, hoặc ``const`` bên trong một hàm chỉ tồn tại trong hàm đó.
   ````typescript
   function test() {
    let x = 10; // chỉ có trong hàm test()
    console.log(x); // OK
    }
    
    test();
    console.log(x); // Lỗi: x is not defined
    ````

- **Block scope** (Khối): Các biến được khai báo bằng ``let`` hoặc ``const`` chỉ tồn tại trong khối {}
    ````typescript
    {
        let y = 20;
        const z = 30;
        console.log(y, z); // OK
    }
    
    console.log(y); // Lỗi: y is not defined
    ````
__2. JavaScript - Câu điều kiện nâng cao__

**2.1. Break**

Break : được sử dụng để thoát ngay lập tức khỏi một vòng lặp, bỏ qua phần còn lại của vòng lặp hoặc case hiện tại 
````typescript
// Thoát khi tìm thấy giá trị
for (let i = 0; i < 10; i++) {
 if (i === 5) {
 break; // Thoát vòng lặp khi i = 5
 }
 console.log(i);
}
// Output: 0, 1, 2, 3, 4
````
**2.2. Continue**

Continue: được sử dụng để bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lượt lặp tiếp theo.
````typescript
// Bỏ qua số chẵn
for (let i = 0; i < 10; i++) {
 if (i % 2 === 0) {
 continue; // Bỏ qua số chẵn
 }
 console.log(i);
}
// Output: 1, 3, 5, 7, 9
````
**2.3. Câu điều kiện if…else**

Câu lệnh `if...else`được dùng để kiểm tra điều kiện và thực thi code khác nhau cho trường hợp true và
false

Cấu trúc cơ bản:
````typescript
if (condition) {
  // thực hiện nếu condition là true
} else {
  // thực hiện nếu condition là false
}
````

**2.4. Câu điều kiện if…else…if**

Câu lệnh `if...else...if` được dùng khi kiểm tra nhiều điều kiện lần lượt và thực thi đoạn mã tương ứng với điều kiện đầu tiên true

Cấu trúc cơ bản:
````typescript
if (condition1) {
  // Thực thi nếu condition1 đúng
} else if (condition2) {
  // Thực thi nếu condition1 sai và condition2 đúng
} else if (condition3) {
  // Thực thi nếu các điều kiện trên đều sai và condition3 đúng
} else {
  // Thực thi nếu tất cả điều kiện trên đều sai
}
````
*Lưu ý:*
- ``else if`` có thể lặp lại nhiều lần.
- ``else`` cuối cùng là tùy chọn, thực hiện khi không có điều nào đúng.

__3. JavaScript - Vòng lặp nâng cao__

__3.1. for...in Loop__

Dùng để duyệt qua các thuộc tính (properties) có    thể đếm được của một object, bao gồm cả thuộc tính kế thừa.

Ví dụ với object:
````typescript
const person = {
 name: "John",
 age: 30,
 city: "Hanoi"
};
for (let key in person) {
 console.log(key + ": " + person[key]);
}
// Output:
// name: John
// age: 30
// city: Hanoi
````

Ví dụ với array:
````typescript
const colors = ["red", "green", "blue"];
colors.customProperty = "rainbow";
for (let index in colors) {
 console.log(index + ": " + colors[index]);
}
// Output:
// 0: red
// 1: green
// 2: blue
// customProperty: rainbow
````

__3.2. forEach Method__

Method của Array để thực thi một function cho mỗi phần tử. Không thể dùng break hoặc continue.

Ví dụ:
````typescript
const fruits = ["apple", "banana", "cherry"];

fruits.forEach(function(fruit) {
  console.log(fruit);
});

// Ouput: 
// apple
// banana
// cherry
````
Ví dụ với index: 
````typescript
const fruits = ["apple", "banana", "cherry"];

fruits.forEach(function(fruit, index) {
  console.log(index + ": " + fruit);
});

// Output:
// 0: apple
// 1: banana
// 2: cherry
````
Ví dụ với arrow function:
````typescript
const fruits = ["apple", "banana", "cherry"];
fruits.forEach(fruit => console.log(fruit.toUpperCase()));

// Output:
// APPLE
// BANANA
// CHERRY
````

__4. JavaScript - Utils function__

Utils function là các hàm có sẵn của JavaScript, giúp việc code trở nên nhanh hơn.

__4.1. Utils function - String__

1️⃣ Trimming (xóa khoảng trắng) - strim()
````typescript
const name = "   Playwright   ";
console.log(name.trim());    // "Playwright"
console.log(name.trimStart()); // "Playwright   "
console.log(name.trimEnd());   // "   Playwright"
````
2️⃣ Chuyển đổi chữ hoa/chữ thường
````typescript
const text = "Hello";

console.log(text.toUpperCase()); // "HELLO"
console.log(text.toLowerCase()); // "hello"
````
3️⃣ Tìm kiếm trong chuỗi
````typescript
const str = "I love JavaScript";

console.log(str.indexOf("Java"));  // 7
console.log(str.includes("love")); // true
console.log(str.startsWith("I"));  // true
console.log(str.endsWith("Script")) // true
````
4️⃣ Lấy ký tự hoặc substring
````typescript
const str = "JavaScript";

console.log(str.charAt(0));     // "J"
console.log(str[1]);            // "a"
console.log(str.substring(0,4)); // "Java"
console.log(str.slice(-6));      // "Script"
````
5️⃣ Thay thế và tách chuỗi
````typescript
const str = "I like cats";

console.log(str.replace("cats", "dogs")); // "I like dogs"
console.log(str.split(" "));               // ["I", "like", "cats"]
console.log(str.repeat(2));                // "I like catsI like cats"
````
6️⃣ Chuyển đổi chuỗi thành mảng và ngược lại
````typescript
const str = "a,b,c,d";
const arr = str.split(","); // ["a", "b", "c", "d"]
const newStr = arr.join("-"); // "a-b-c-d"
````
__4.2. Utils function - Array__

1️⃣ Tạo mảng mới - **map()** : bằng cách áp dụng một hàm lên từng phần tử
của mảng gốc. Trả về mảng mới có cùng độ dài
````typescript
// map() - tạo mảng mới
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(num => num * num);
console.log(squared); // [1, 4, 9, 16, 25]
````
2️⃣ Tạo mảng mới **filter()** : Tạo mảng mới chỉ chứa các phần tử thỏa mãn điều kiện trong hàm callback. Trả về mảng đã được lọc
````typescript
const numbers = [1, 2, 3, 4, 5];

// filter - tạo mảng mới chỉ chứa phần tử thỏa điều kiện
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // [2, 4]
````
3️⃣ Tìm kiếm - **find() và findIndex()** : Tìm và trả về phần tử đầu tiên trong mảng thỏa mãn điều kiện. Trả về undefined nếu không tìm thấy
````typescript
const numbers = [1, 2, 3, 4, 5];

// find - trả về phần tử đầu tiên thỏa điều kiện
const firstEven = numbers.find(num => num % 2 === 0);
console.log(firstEven); // 2

// findIndex - trả về index đầu tiên thỏa điều kiện
const index = numbers.findIndex(num => num > 3);
console.log(index); // 3
````
4️⃣ Biến đổi mảng nâng cao - **reduce()**: Duyệt qua mảng và tích lũy các phần tử thành một giá trị
duy nhất (số, chuỗi, object...) dựa trên hàm callback
````typescript
const numbers = [1, 2, 3, 4, 5];

// reduce - tính tổng, tích, hoặc kết quả phức tạp
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15
````
5️⃣ Kiểm tra điều kiện - **some() và every()**: Kiểm tra xem có phần tử trong mảng thỏa mãn điều kiện hay không. Trả về true/false.
````typescript
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.includes(3)); // true
console.log(numbers.some(num => num > 4)); // true
console.log(numbers.every(num => num > 0)); // true
````
6️⃣ Sắp xếp và đảo ngược - **sort() và reverse()** : Sắp xếp các phần tử trong mảng theo thứ tự (mặc định là alphabet/tăng dần). Thay đổi mảng gốc.
````typescript
const numbers = [3, 1, 4, 2];

// sort
numbers.sort((a, b) => a - b); // [1, 2, 3, 4]
numbers.sort((a, b) => b - a); // [4, 3, 2, 1]

// reverse
numbers.reverse(); // đảo ngược mảng
````
7️⃣ Thêm phần tử cuối - **push()** : Thêm một hoặc nhiều phần tử vào cuối mảng. Thay đổi mảng gốc và trả về độ dài mới.
````typescript
const fruits = ["apple", "banana", "cherry"];

// Thêm vào cuối
fruits.push("orange"); // ["apple", "banana", "cherry", "orange"]
````
8️⃣ Thêm phần tử đầu - **unshift()** : hêm một hoặc nhiều phần tử vào đầu mảng. Thay đổi mảng gốc và trả về độ dài mới của mảng.
````typescript
const fruits = ["apple", "banana", "cherry", "orange"];

// Thêm vào đầu
fruits.unshift("mango"); // ["mango", "apple", "banana", "cherry", "orange"]
````
9️⃣ Xóa phần tử cuối - **pop()** : Xóa và trả về phần tử cuối cùng của mảng. Thay đổi mảng gốc và làm giảm độ dài.
````typescript
const fruits = ["mango", "apple", "banana", "cherry","orange"];

// Xóa phần tử cuối
fruits.pop(); // ["mango", "apple", "banana", "cherry"]
````
🔟 Xóa phần tử đầu - **shift()** : Xóa và trả về phần tử đầu tiên của mảng. Thay đổi mảng gốcvà làm giảm độ dài.
````typescript
const fruits = ["mango", "apple", "banana", "cherry"];

// Xóa phần tử đầu
fruits.shift(); // ["apple", "banana", "cherry"]
````
