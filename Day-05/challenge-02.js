// problem 02: Find First Even Number
// একটি function তৈরি করো findFirstEven(numbers) নামে।

// কাজ: Array থেকে প্রথম Even Number খুঁজে return করতে হবে।
// Rules:
// - for loop ব্যবহার করবে।
// - % operator ব্যবহার করবে।
// - find() ব্যবহার করবে না।
// - প্রথম Even Number পেলেই return করবে।

function findFirstEven(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      return numbers[i];
    }
  }
}

console.log(findFirstEven([1, 3, 5, 8, 10]));
console.log(findFirstEven([2, 4, 6, 8]));
console.log(findFirstEven([1, 3, 7, 9]));
console.log(findFirstEven([11, 13, 16, 20]));
