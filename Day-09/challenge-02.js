// Challenge 02: Find Second Smallest Number
// Problem: একটি array থেকে দ্বিতীয় সর্বনিম্ন Unique Number বের করতে হবে।

// Requirements:
// - findSecondSmallest(numbers) function তৈরি করবে।
// - দ্বিতীয় সর্বনিম্ন unique number return করবে।
// - দ্বিতীয় unique number না থাকলে null return করবে।
// - Negative number support করতে হবে।
// Rules & Restrictions:
// - sort() ব্যবহার করা যাবে না।
// - Math.min() ব্যবহার করা যাবে না।
// - Set ব্যবহার করা যাবে না।
// - for অথবা for...of loop ব্যবহার করবে।
// - if...else ব্যবহার করতে পারবে।
// Hint:

// এবার দুটি variable ব্যবহার করবে:
// let smallest = Infinity;
// let secondSmallest = Infinity;

function findSecondSmallest(numbers) {
  let smallest = Infinity;
  let secondSmallest = Infinity;
  for (let num of numbers) {
    if (num < smallest) {
      secondSmallest = smallest;
      smallest = num;
    } else if (num < secondSmallest && num > smallest) {
      secondSmallest = num;
    }
  }
  if (secondSmallest === Infinity) {
    return null;
  }
  return secondSmallest;
}

console.log(findSecondSmallest([10, 20, 30, 40, 50]));
console.log(findSecondSmallest([10, 10, 20, 30]));
console.log(findSecondSmallest([5, 5, 5, 5]));
console.log(findSecondSmallest([-10, -5, -20, -2]));
console.log(findSecondSmallest([100, 90]));
