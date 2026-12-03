// Problem 04: Sum of Even Numbers
// একটি Function তৈরি করবে, যার নাম sumEvenNumbers()।

// শর্ত:
// 1. Function একটি Number (n) গ্রহণ করবে।
// 2. 1 থেকে n পর্যন্ত শুধু Even Number যোগ করবে।
// 3. for Loop ব্যবহার করবে।
// 4. সব Even Number-এর যোগফল return করবে।

// Hint
// দুটি বিষয় মনে রাখবে:
// - Even Number চেক: i % 2 === 0
// - যোগ করার Logic: sum = sum + i

function sumEvenNumbers(n) {
  let result = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      result = result + i;
    }
  }
  return result;
}

console.log(sumEvenNumbers(10));
console.log(sumEvenNumbers(20));
console.log(sumEvenNumbers(5));
