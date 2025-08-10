//  // 1. Loop through fruits
//         let fruits = ["apple", "banana", "cherry"];
//         for (let fruit of fruits) {
//             console.log(fruit);
//         }

//         // 2. Add colors to paragraph
//         let colors = ["red", "green", "blue"];
//         let outputPara = document.querySelector("#output");
//         for (let color of colors) {
//             outputPara.textContent += color + " ";
//         }

//         // 3. For loop from 1 to 10
//         for (let i = 1; i <= 10; i++) {
//             console.log(i);
//         }

//         // 4. While loop from 5 to 1
//         let num = 5;
//         while (num >= 1) {
//             console.log(num);
//             num--;
//         }

//         // 5. Show names separated by commas
//         let names = ["Ali", "Sara", "Ahmed"];
//         document.querySelector("#names").textContent = names.join(", ");

//         // 6. Change status text
//         document.querySelector("#status").textContent = "Loading...";

//         // 7. Calculate sum of array
//         let numbers = [5, 10, 15];
//         let sum = 0;
//         for (let number of numbers) {
//             sum += number;
//         }
//         document.querySelector("#sum").textContent = "Total: " + sum;

//         // 8. Display cities as single string
//         let cities = ["Karachi", "Lahore", "Quetta"];
//         document.querySelector("#cities").textContent = cities.join(", ");

//         // 9. Even numbers from 1 to 20
//         for (let i = 1; i <= 20; i++) {
//             if (i % 2 === 0) {
//                 console.log(i);
//             }
//         }

//         // 10. Find largest number
//         let nums = [45, 22, 89, 100];
//         let maxNum = nums[0];
//         for (let n of nums) {
//             if (n > maxNum) {
//                 maxNum = n;
//             }
//         }
//         document.querySelector("#max").textContent = "Max: " + maxNum;

//         // 11. Change result text
//         document.querySelector("#result").textContent = "Task Complete";

//         // 12. Average temperature
//         let temps = [30, 35, 32, 40];
//         let totalTemp = 0;
//         for (let t of temps) {
//             totalTemp += t;
//         }
//         let avgTemp = totalTemp / temps.length;
//         document.querySelector("#averageTemp").textContent = "Average: " + avgTemp;