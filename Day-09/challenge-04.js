// Challenge 04: Find Duplicate Elements
// Problem: একটি array থেকে সব Duplicate Number বের করতে হবে। প্রতিটি Duplicate Number result array-তে মাত্র একবার থাকবে।

// Requirements:
// - findDuplicates(numbers) function তৈরি করবে।
// - Duplicate number-গুলো নতুন array-তে return করবে।
// - কোনো duplicate না থাকলে empty array [] return করবে।
// - Original array পরিবর্তন করা যাবে না।
// Rules & Restrictions:
// - Set ব্যবহার করা যাবে না।
// - filter() ব্যবহার করা যাবে না।
// - sort() ব্যবহার করা যাবে না।
// - for অথবা for...of loop ব্যবহার করবে।
// - Nested loop ব্যবহার করতে পারবে।
// - includes() ব্যবহার করা যাবে না।
// Hint:

// এবার দুটি loop ব্যবহার করার কথা চিন্তা করো।
// 1. প্রথম loop দিয়ে একটি number নির্বাচন করবে।
// 2. দ্বিতীয় loop দিয়ে check করবে সেই number আগে এসেছে কি না।
// 3. Duplicate পাওয়া গেলে result array-তে আগে যোগ করা হয়েছে কি না, সেটাও check করতে হবে।

function findDuplicates(numbers) {
  let arr = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] == numbers[j]) {
        let isExist = false;
        for (let k = 0; k < arr.length; k++) {
          if (arr[k] === numbers[i]) {
            isExist = true;
          }
        }
        if (!isExist) {
          arr.push(numbers[i]);
        }
      }
    }
  }
  return arr;
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1]));
console.log(findDuplicates([5, 5, 5, 5]));
console.log(findDuplicates([1, 2, 3, 4]));
console.log(findDuplicates([10, 20, 10, 30, 20, 40]));
console.log(findDuplicates([1, 1, 2, 2, 3, 3]));
