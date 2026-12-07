// Challenge 03
// Challenge: Find Triplets With Given Sum

// তোমাকে একটি numbers array এবং একটি target number দেওয়া হবে।

// তোমার কাজ হলো array থেকে এমন তিনটি আলাদা number খুঁজে বের করা, যাদের যোগফল target-এর সমান।
// function findTriplets(numbers, target) {
//   // তোমার code
// }
// Rules
// 1. Nested for loop ব্যবহার করবে (তিনটি loop লাগবে)।
// 2. তিনটি আলাদা index ব্যবহার করতে হবে।
// 3. i, j, k দিয়ে array-এর element নির্বাচন করবে।
// 4. তিনটি number-এর যোগফল target-এর সমান হলে result-এ push করবে।
// 5. Set, Map, filter(), find(), includes() ব্যবহার করা যাবে না।
// 6. সব matching triplets খুঁজে বের করতে হবে।
// 7. সব loop শেষ হওয়ার পরে return result করবে।
// Hint
// আগের Challenge 02-তে তুমি দুটি number নিয়ে Pair তৈরি করেছিলে।

// এবার একই Logic ব্যবহার করবে, তবে তিনটি আলাদা index লাগবে।

function findTriplets(numbers, target) {
  let arr = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === target) {
          arr.push([numbers[i], numbers[j], numbers[k]]);
        }
      }
    }
  }
  return arr;
}

console.log(findTriplets([1, 2, 3, 4, 5], 9));
console.log(findTriplets([2, 4, 6, 8, 10], 18));
console.log(findTriplets([1, 2, 3, 4], 20));
console.log(findTriplets([5, 5, 5, 5], 15));
