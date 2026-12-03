// Problem: Find Sum of Odd Numbers

// একটি sumOddNumbers(n) function তৈরি করো।
// Function-টি 1 থেকে n পর্যন্ত সব Odd Number যোগ করে total result return করবে।

// console.log(sumOddNumbers(10)); // 25
// console.log(sumOddNumbers(20)); // 100
// console.log(sumOddNumbers(5));  // 9
// console.log(sumOddNumbers(1));  // 1

// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - % operator দিয়ে Odd Number check করবে।
// - একটি accumulator variable ব্যবহার করবে।
// Hint: আগের Challenge-এ তুমি counter++ ব্যবহার করেছিলে। এবার Odd Number পেলে শুধু count বাড়াবে না, সংখ্যাটিকে accumulator-এর সঙ্গে যোগ করবে।

function sumOddNumbers(n) {
  let accumulator = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 1) {
      accumulator += i;
    }
  }
  return accumulator;
}

console.log(sumOddNumbers(10));
console.log(sumOddNumbers(20));
console.log(sumOddNumbers(5));
console.log(sumOddNumbers(1));
