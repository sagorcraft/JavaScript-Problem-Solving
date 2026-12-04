// Challenge 03: Find First Odd Number
// একটি function তৈরি করো findFirstOdd(numbers) নামে।

// কাজ: Array থেকে প্রথম Odd Number খুঁজে return করতে হবে।

// Rules:
// - for loop ব্যবহার করবে।
// - % operator ব্যবহার করবে।
// - find() ব্যবহার করবে না।
// - প্রথম Odd Number পেলেই return করবে।

function findFirstOdd(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 1) {
      return numbers[i];
    }
  }
}

console.log(findFirstOdd([2, 4, 6, 7, 9]));
console.log(findFirstOdd([1, 3, 5, 7]));
console.log(findFirstOdd([2, 4, 6, 8]));
console.log(findFirstOdd([10, 12, 15, 17]));
