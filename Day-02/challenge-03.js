// Problem 03: Factorial of a Number

// একটি Function তৈরি করবে, যার নাম factorial()।
// একটি Number-এর Factorial বের করতে হবে।
// Factorial অর্থ হলো ১ থেকে ওই Number পর্যন্ত সব Number গুণ করা।

// উদাহরণ:
// 5! = 5 \times 4 \times 3 \times 2 \times 1 = 120

// শর্ত:
// 1. Function একটি Number গ্রহণ করবে।
// 2. for Loop ব্যবহার করবে।
// 3. Final Result return করবে।
// Hint:
// এবার sum = 0 দিয়ে শুরু করবে না। চিন্তা করো, গুণ করার ক্ষেত্রে প্রাথমিক Value কত হওয়া উচিত?

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}

console.log(factorial(5));
console.log(factorial(4));
console.log(factorial(3));
console.log(factorial(9));
