// Problem 01: Sum of Numbers from 1 to N
// একটি Function তৈরি করবে, যার নাম হবে sumNumbers()।

// শর্ত:
// 1. Function একটি Number (n) গ্রহণ করবে।
// 2. 1 থেকে n পর্যন্ত সব Number যোগ করবে।
// 3. সর্বশেষ যোগফল return করবে।
// 4. অবশ্যই for Loop ব্যবহার করবে।

// তোমাকে একটি Variable নিতে হবে, যেখানে প্রতিবার যোগফল জমা হবে।

// let sum = 0

function sumNumbers(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }
  return sum;
}
console.log(sumNumbers(5));
console.log(sumNumbers(10));
console.log(sumNumbers(3));
