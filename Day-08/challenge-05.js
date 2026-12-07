// Challenge 05
// এটি Day 08-এর শেষ Challenge। একটু কঠিন হবে।
// Difficulty: Advanced
// Challenge: Find All Triplets With Zero Sum

// একটি array দেওয়া থাকবে। এমন সব তিনটি আলাদা number খুঁজে বের করবে, যাদের যোগফল 0।

// Function:
// function findZeroSumTriplets(numbers) {
//   // তোমার code
// }
// Rules
// 1. তিনটি Nested for loop ব্যবহার করবে।
// 2. তিনটি আলাদা index ব্যবহার করবে।
// 3. তিনটি number-এর sum 0 কি না check করবে।
// 4. Match পেলে result array-তে push করবে।
// 5. Set, Map, filter(), includes(), sort() ব্যবহার করা যাবে না।
// 6. সব matching triplets return করবে।
// একটি বিষয়: এখানে প্রতিটি valid index combination আলাদাভাবে গণনা করবে। Duplicate values থাকলেও আলাদা index combination হলে সেটি valid।

function findZeroSumTriplets(numbers) {
  let arr = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === 0) {
          arr.push([numbers[i], numbers[j], numbers[k]]);
        }
      }
    }
  }
  return arr;
}

console.log(findZeroSumTriplets([-1, 0, 1, 2, -1, -4]));
console.log(findZeroSumTriplets([0, 0, 0, 0]));
console.log(findZeroSumTriplets([1, 2, 3, 4]));
console.log(findZeroSumTriplets([-2, 0, 2, 1, -1]));
