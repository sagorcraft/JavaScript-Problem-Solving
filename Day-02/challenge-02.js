// Problem 02: Multiplication Table

// একটি Function তৈরি করবে, যার নাম multiplicationTable()।
// শর্ত:
// [ 1. Function একটি Number গ্রহণ করবে।
// 2. সেই Number-এর ১ থেকে ১০ পর্যন্ত Multiplication Table Print করবে।
// 3. অবশ্যই for Loop ব্যবহার করবে। ]

// Hint:
// প্রতিবার গুণফল বের করতে:
// num * i

function multiplicationTable(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}
multiplicationTable(20);
