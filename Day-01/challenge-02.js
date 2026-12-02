// Problem 02: Check Even or Odd

//একটি Function তৈরি করবে, যার নাম হবে checkEvenOdd()।

// শর্ত:
// 1. Function একটি Number গ্রহণ করবে।
// 2. Number টি Even হলে "Even" Return করবে।
// 3. Number টি Odd হলে "Odd" Return করবে।

function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

let result = checkEvenOdd(5);
let result2 = checkEvenOdd(10);
let result3 = checkEvenOdd(7);

console.log(result, result2, result3);
