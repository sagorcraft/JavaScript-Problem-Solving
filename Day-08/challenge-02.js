// Challenge 02
// Challenge: Find All Pairs With Given Sum

// আগের Challenge-এ প্রথম matching pair return করেছিলে। এবার তোমাকে সব matching pair খুঁজে বের করতে হবে।
// function findAllPairs(numbers, target) {
//   // তোমার code
// }
// Rules
// 1. Nested for loop ব্যবহার করতে হবে।
// 2. j = i + 1 দিয়ে শুরু করবে।
// 3. if condition ব্যবহার করবে।
// 4. Pair পাওয়া গেলে result array-তে push করবে।
// 5. সব pair খুঁজে বের করার পর return result করবে।
// 6. Set, Map, filter(), find() ব্যবহার করা যাবে না।
// 7. প্রথম pair পাওয়ার পর return করা যাবে না।
// Challenge 01-এর সঙ্গে মূল পার্থক্য: এবার return loop-এর ভিতরে নয়, সব loop শেষ হওয়ার পরে হবে।

function findAllPairs(numbers, target) {
  let arr = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) {
        arr.push([numbers[i], numbers[j]]);
      }
    }
  }

  return arr;
}

console.log(findAllPairs([1, 2, 3, 4, 5], 6));
console.log(findAllPairs([2, 4, 3, 5, 7, 8], 10));
console.log(findAllPairs([1, 2, 3, 4], 20));
console.log(findAllPairs([5, 5, 5, 5], 10));

