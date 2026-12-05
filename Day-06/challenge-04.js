// Challenge 04: Find Missing Number

// একটি Function তৈরি করো findMissingNumber(numbers, n) নামে।

// কাজ: 1 থেকে n পর্যন্ত সংখ্যার মধ্যে Array-তে কোন Number নেই, সেটি return করতে হবে।

// ধরে নাও, প্রতিটি Array-তে ঠিক একটি Number Missing থাকবে।
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. if condition ব্যবহার করবে।
// 3. includes() ব্যবহার করবে না।
// 4. Set ব্যবহার করবে না।
// 5. Missing Number return করবে।
// Hint
// ধরো:
// let numbers = [1, 2, 4, 5];
// let n = 5;

// তাহলে তোমাকে 1 থেকে 5 পর্যন্ত প্রতিটি Number check করতে হবে।
// - 1 Array-তে আছে?
// - 2 Array-তে আছে?
// - 3 Array-তে আছে?
// - 4 Array-তে আছে?
// - 5 Array-তে আছে?
// যে Number Array-তে পাওয়া যাবে না, সেটিই Missing Number।

// একটি প্রশ্ন: এই Problem সমাধান করতে কি Nested for loop ব্যবহার করা প্রয়োজন, নাকি একটি loop দিয়েই করতে পারবে?

function findMissingNumber(numbers, n) {
  for (let i = 1; i <= n; i++) {
    let isExist = false;
    for (let j = 0; j < numbers.length; j++) {
      if (numbers[j] === i) {
        isExist = true;
      }
    }
    if (!isExist) {
      return i;
    }
  }
}

console.log(findMissingNumber([1, 2, 4, 5], 5));
console.log(findMissingNumber([1, 2, 3, 5], 5));
console.log(findMissingNumber([2, 3, 4, 5], 5));
console.log(findMissingNumber([1, 2, 3, 4], 5));
