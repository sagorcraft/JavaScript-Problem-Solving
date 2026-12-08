// Challenge 03: Move All Zeros to the End
// Problem: একটি array-এর সব 0-কে শেষে নিয়ে যেতে হবে। অন্য number-গুলোর original order পরিবর্তন করা যাবে না।

// Requirements:
// - moveZeros(numbers) function তৈরি করবে।
// - সব non-zero number-এর order ঠিক রাখতে হবে।
// - সব zero array-এর শেষে থাকবে।
// - নতুন array return করবে।
// Rules & Restrictions:
// - sort() ব্যবহার করা যাবে না।
// - filter() ব্যবহার করা যাবে না।
// - reverse() ব্যবহার করা যাবে না।
// - for অথবা for...of loop ব্যবহার করবে।
// - if...else ব্যবহার করতে পারবে।
// - নতুন array তৈরি করবে।
// Hint:

// দুটি বিষয় চিন্তা করো:
// 1. প্রথমে সব non-zero number নতুন array-তে রাখবে।
// 2. তারপর যতগুলো zero ছিল, সেগুলো শেষে যোগ করবে।

function moveZeros(numbers) {
  let arr = [];
  let zeroCount = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== 0) {
      arr.push(numbers[i]);
    } else {
      zeroCount++;
    }
  }

  for (let i = 0; i < zeroCount; i++) {
    arr.push(0);
  }

  return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
console.log(moveZeros([1, 2, 3]));
console.log(moveZeros([0, 0, 0, 5]));
console.log(moveZeros([4, 0, 5, 0, 2]));
console.log(moveZeros([0, 0, 0]));
