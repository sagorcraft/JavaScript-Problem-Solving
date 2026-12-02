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

console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));
