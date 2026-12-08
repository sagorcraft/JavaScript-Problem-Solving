// Find Maximum Difference
// Problem: একটি array থেকে সর্বোচ্চ এবং সর্বনিম্ন number-এর পার্থক্য বের করতে হবে।

// Requirements:
// - findMaxDifference(numbers) function তৈরি করবে।
// - Maximum number এবং Minimum number খুঁজে বের করবে।
// - তাদের difference return করবে।
// - Array-তে একটি বা কোনো element না থাকলে null return করবে।
// Rules & Restrictions:
// - sort() ব্যবহার করা যাবে না।
// - Math.max() ব্যবহার করা যাবে না।
// - Math.min() ব্যবহার করা যাবে না।
// - for অথবা for...of loop ব্যবহার করবে।
// - if...else ব্যবহার করতে পারবে।
// Hint:

// দুটি variable দিয়ে শুরু করো:
// let largest = -Infinity;
// let smallest = Infinity;

// 1. Loop দিয়ে largest number খুঁজবে।
// 2. একই loop দিয়ে smallest number খুঁজবে।
// 3. Loop শেষ হলে largest - smallest return করবে।

function findMaxDifference(numbers) {
  let largest = -Infinity;
  let smallest = Infinity;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
    if (numbers[i] < smallest) {
      smallest = numbers[i];
    }
  }
  if (numbers.length < 2) {
    return null;
  }
  return largest - smallest;
}

console.log(findMaxDifference([10, 20, 30, 40, 50]));
console.log(findMaxDifference([5, 10, 15, 20]));
console.log(findMaxDifference([-10, -5, -20, -2]));
console.log(findMaxDifference([100, 90]));
console.log(findMaxDifference([5]));
console.log(findMaxDifference([]));
