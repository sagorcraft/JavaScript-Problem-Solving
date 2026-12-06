// Challenge 04
//  Find Unique Elements

// এবার তোমাকে একটি Array দেওয়া হবে। তোমার কাজ হলো যেসব Number Array-তে মাত্র একবার আছে, সেগুলো একটি নতুন Array-তে return করা।
// function findUniqueElements(numbers) {
//   // তোমার code
// }
// Rules
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. if condition ব্যবহার করবে।
// 4. filter(), Set, Map, includes() ব্যবহার করবে না।
// 5. নতুন Array return করতে হবে।
// Hint
// Day 07 Challenge 02-এর countFrequency() মনে করো।

// সেখানে তুমি একটি Number কতবার আছে, সেটা counter দিয়ে count করেছিলে।

// এবার সেই একই Logic ব্যবহার করে:
// - প্রতিটি Number-এর frequency count করবে।
// - Frequency ঠিক 1 হলে নতুন Array-তে push করবে।

function findUniqueElements(numbers) {
  let result = [];
  for (let i = 0; i < numbers.length; i++) {
    let counter = 0;
    for (let k = 0; k < numbers.length; k++) {
      if (numbers[i] === numbers[k]) {
        counter++;
      }
    }
    if (counter === 1) {
      result.push(numbers[i]);
    }
  }

  return result;
}

console.log(findUniqueElements([1, 2, 2, 3, 4, 4, 5]));
console.log(findUniqueElements([5, 5, 5, 2, 3, 3]));
console.log(findUniqueElements([1, 2, 3, 4]));
console.log(findUniqueElements([7, 7, 8, 8]));
