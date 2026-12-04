// Problem: Find the Average of Array

// একটি findAverage(numbers) function তৈরি করো, যেটি Array-এর সব Number-এর Average বের করে return করবে।

// শর্ত:
// - for loop ব্যবহার করবে।
// - একটি accumulator variable ব্যবহার করবে।
// - numbers.length ব্যবহার করবে।
// - reduce() ব্যবহার করা যাবে না।

// Hint:
// প্রথমে সব Number যোগ করবে, তারপর Total Sum-কে Array-এর মোট element সংখ্যা দিয়ে ভাগ করবে।

function findAverage(numbers) {
  let sumArr = 0;
  for (let i = 0; i < numbers.length; i++) {
    sumArr += numbers[i];
  }

  return sumArr / numbers.length;
}

console.log(findAverage([10, 20, 30]));
console.log(findAverage([5, 10, 15, 20]));
console.log(findAverage([2, 4, 6, 8]));
console.log(findAverage([10, 20]));
