// Challenge 01: Count Specific Number
// Problem: একটি function তৈরি করো countNumber(numbers, target) নামে।

// কাজ: একটি Array-এর মধ্যে নির্দিষ্ট target number কতবার আছে তা count করে return করতে হবে।
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. if condition ব্যবহার করবে।
// 3. একটি counter variable ব্যবহার করবে।
// 4. filter() ব্যবহার করবে না।
// 5. Function থেকে final count return করবে।
// Hint:
// - একটি counter variable 0 দিয়ে শুরু করবে।
// - Loop দিয়ে প্রতিটি number check করবে।
// - numbers[i] যদি target-এর সমান হয়, counter ১ বাড়াবে।
// - Loop শেষ হলে counter return করবে।

function countNumber(numbers, target) {
  let counter = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) {
      counter++;
    }
  }
  return counter;
}

console.log(countNumber([1, 2, 3, 2, 4, 2], 2));
console.log(countNumber([5, 5, 5, 5], 5));
console.log(countNumber([1, 2, 3, 4], 7));
console.log(countNumber([10, 20, 10, 30, 10], 10));
