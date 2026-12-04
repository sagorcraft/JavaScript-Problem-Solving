// Problem: Reverse an Array

// একটি reverseArray(numbers) function তৈরি করো, যেটি একটি Array-এর element-গুলো উল্টো ক্রমে সাজিয়ে নতুন Array return করবে।
// শর্ত:
// - for loop ব্যবহার করবে।
// - একটি নতুন Array তৈরি করবে।
// - reverse() method ব্যবহার করা যাবে না।
// - Original Array পরিবর্তন করা যাবে না।
// Hint:

// নতুন Array তৈরি করবে: let reversed = [];

function reverseArray(numbers) {
  let reversed = [];
  for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
  }
  return reversed;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
console.log(reverseArray([10, 20, 30]));
console.log(reverseArray([5, 8, 9]));
