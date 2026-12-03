// Problem 04: Calculate Positive, Negative or Zero

// একটি Function তৈরি করবে, নাম হবে checkNumber()।

// শর্ত:
// 1. Function একটি Number গ্রহণ করবে।
// 2. Number শূন্যের চেয়ে বড় হলে "Positive" Return করবে।
// 3. শূন্যের চেয়ে ছোট হলে "Negative" Return করবে।
// 4. Number শূন্য হলে "Zero" Return করবে।

function checkNumber(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

let abc = checkNumber(10);
let abc2 = checkNumber(-5);
let abc3 = checkNumber(0);

console.log(abc, abc2, abc3);
