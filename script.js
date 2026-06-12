
let date = new Date("2024/06/29");
console.log(date);
let time = new Date("2024/06/29");
console.log(time);
let datetime = new Date("2024/06/29 10:30:00");
console.log(datetime);
//string methods with explanation
// 1. length: returns the length of the string
let str = "Hello World";
console.log(str.length); // Output: 11
// 2. toUpperCase(): converts the string to uppercase
console.log(str.toUpperCase());
// 3. toLowerCase(): converts the string to lowercase
console.log(str.toLowerCase());
// 4. indexOf(): returns the index of the first occurrence of a specified value in a string
console.log(str.indexOf("o")); // Output: 4
// 5. lastIndexOf(): returns the index of the last occurrence of a specified value in a string
console.log(str.lastIndexOf("o")); // Output: 7
// 6. slice(): extracts a section of a string and returns it as a new string
console.log(str.slice(0, 5)); // Output: Hello
// 7. substring(): returns a part of the string between the start and end indexes
console.log(str.substring(0, 5)); // Output: Hello
// 8. replace(): replaces a specified value with another value in a string
console.log(str.replace("World", "Everyone")); // Output: Hello Everyone
// 9. split(): splits a string into an array of substrings
console.log(str.split(" ")); // Output: ["Hello", "World"]
// 10. trim(): removes whitespace from both ends of a string

let str2 = "   Hello World   ";
console.log(str2.trim()); // Output: "Hello World"
