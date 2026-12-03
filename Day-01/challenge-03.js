//Problem 03: Find the Largest Number

// একটি Function তৈরি করবে, যার নাম findLargest()।

// শর্ত:
// 1. Function তিনটি Number গ্রহণ করবে।
// 2. তিনটি Number-এর মধ্যে সবচেয়ে বড় Number Return করবে।

function findLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

console.log(findLargest(10, 20, 30));
console.log(findLargest(50, 25, 15));
console.log(findLargest(100, 200, 150));
