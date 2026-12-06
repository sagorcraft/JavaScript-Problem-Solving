// Challenge 03
//  Find Common Elements
// Problem
// তোমাকে দুটি Number Array দেওয়া হবে। তোমার কাজ হলো দুটি Array-তেই যেসব Number রয়েছে, সেগুলো খুঁজে একটি নতুন Array-তে return করা।
// function findCommonElements(arr1, arr2) {
//    তোমার code
// }
// Rules
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. if condition ব্যবহার করবে।
// 4. includes(), Set, filter() ব্যবহার করবে না।
// 5. Result Array-তে Duplicate Number রাখা যাবে না।
// 6. Function থেকে অবশ্যই return করতে হবে।
// Hints
// Day 06-এর দুটি Challenge মনে করো:
// - removeDuplicates() — Duplicate Number বাদ দেওয়া।
// - findDuplicates() — Duplicate Number খুঁজে বের করা।
// এখানে তোমার প্রয়োজন হবে:
// let result = [];

// এরপর চিন্তা করো:
// - Outer loop দিয়ে প্রথম Array-এর Number নেবে।
// - Inner loop দিয়ে দ্বিতীয় Array-এর সঙ্গে compare করবে।
// - Number match করলে result-এ রাখবে।
// - একই Number যেন একাধিকবার না আসে, সেটি check করবে।

function findCommonElements(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    let isMatch = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        isMatch = true;
        break;
      }
    }
    if (isMatch) {
      let isExist = false;
      for (let k = 0; k < result.length; k++) {
        if (result[k] === arr1[i]) {
          isExist = true;
        }
      }
      if (!isExist) {
        result.push(arr1[i]);
      }
    }
  }

  return result;
}

console.log(findCommonElements([1, 2, 3, 4], [3, 4, 5, 6]));
console.log(findCommonElements([10, 20, 30], [20, 30, 40]));
console.log(findCommonElements([1, 2, 3], [4, 5, 6]));
console.log(findCommonElements([1, 1, 2, 3], [1, 2, 2, 4]));
