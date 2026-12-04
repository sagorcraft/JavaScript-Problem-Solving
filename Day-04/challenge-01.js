// Problem: Sum of Array Elements

// একটি sumArray(numbers) function তৈরি করো, যেটি Array-এর সব Number যোগ করে total result return করবে।
// শর্ত:
// - for loop ব্যবহার করবে।
// - একটি accumulator variable ব্যবহার করবে।
// - numbers.length ব্যবহার করবে।
// - reduce() ব্যবহার করা যাবে না।
// Hint:

// আগে তুমি sumNumbers() এবং sumOddNumbers() তৈরি করেছ। এবার সেই logic ব্যবহার করবে, তবে Number-গুলো আসবে Array থেকে।

function sumArray(numbers) {
  let accumulator = 0;
  for (let i = 0; i < numbers.length; i++) {
    accumulator += numbers[i];
  }

  return accumulator;
}

console.log(sumArray([10, 20, 30]));
console.log(sumArray([5, 10, 15, 20]));
console.log(sumArray([1, 2, 3, 4, 5]));
console.log(sumArray([-5, 10, -2]));
