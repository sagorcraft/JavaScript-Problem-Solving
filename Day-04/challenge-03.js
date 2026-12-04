// Problem: Count Negative Numbers in an Array

// একটি countNegative(numbers) function তৈরি করো, যেটি Array-এর মধ্যে কতগুলো Negative Number আছে তা গণনা করে return করবে।
// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - Counter variable ব্যবহার করবে।
// - 0 Negative Number হিসেবে গণনা করা যাবে না।
// Hint: আগের Challenge-এ Positive Number-এর জন্য > 0 ব্যবহার করেছিলে। এবার Negative Number-এর জন্য কোন operator ব্যবহার করবে?

function countNegative(numbers) {
  let counter = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < 0) {
      counter++;
    }
  }
  return counter;
}

console.log(countNegative([10, -5, 20, 0, -30]));
console.log(countNegative([-1, -2, -3, 5]));
console.log(countNegative([1, 2, 3, 4]));
console.log(countNegative([-5, 0, -10]));
