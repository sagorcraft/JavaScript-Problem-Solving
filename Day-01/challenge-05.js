// Problem 05: Print Numbers from 1 to N

// একটি Function তৈরি করবে, যার নাম printNumbers()।

// শর্ত:
// 1. Function একটি Number গ্রহণ করবে।
// 2. 1 থেকে শুরু করে সেই Number পর্যন্ত সব Number Console-এ Print করবে।
// 3. এখানে for Loop ব্যবহার করবে।

function printNumbers(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}
printNumbers(5);
printNumbers(8);
