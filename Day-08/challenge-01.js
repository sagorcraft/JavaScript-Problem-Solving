// Challenge 01
// Challenge: Find Pair With Given Sum

// তোমাকে একটি numbers array এবং একটি target number দেওয়া হবে।

// তোমার কাজ হলো array-এর মধ্যে এমন দুটি number খুঁজে বের করা, যাদের যোগফল target-এর সমান।
// function findPair(numbers, target) {
//   // তোমার code
// }
// Rules
// 1. for loop ব্যবহার করতে হবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. if condition ব্যবহার করতে পারবে।
// 4. return দিয়ে দুটি number-এর array return করতে হবে।
// 5. filter(), find(), findIndex(), includes(), Map ব্যবহার করা যাবে না।
// 6. একটি number-কে নিজের সঙ্গে যোগ করে target তৈরি করা যাবে না। যেমন [3], target 6 হলে [] return হবে।
// 7. Pair পাওয়া গেলে সঙ্গে সঙ্গে return করবে।
// তোমার লক্ষ্য
// এই Challenge-এ শিখবে:
// - Nested Loop দিয়ে Pair Finding
// - Array-এর দুটি আলাদা element compare করা
// - Target Sum Logic
// - Early Return

function findPair(numbers, target) {
  let arr = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        return [numbers[i], numbers[j]];
      }
    }
  }
  return arr;
}

console.log(findPair([2, 7, 11, 15], 9));
console.log(findPair([3, 2, 4], 6));
console.log(findPair([1, 5, 8, 3], 11));
console.log(findPair([1, 2, 3, 4], 10));
