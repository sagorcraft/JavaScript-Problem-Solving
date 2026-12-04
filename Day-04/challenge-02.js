// Problem: Count Positive Numbers in an Array

// একটি countPositive(numbers) function তৈরি করো, যেটি Array-এর মধ্যে কতগুলো Positive Number আছে তা গণনা করে return করবে।
// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - Counter variable ব্যবহার করবে।
// - 0 Positive Number হিসেবে গণনা করা যাবে না।
// Hint:

// Positive Number check করার জন্য কোন comparison operator ব্যবহার করবে?

function countPositive(numbers) {
  let counter = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      counter++;
    }
  }
  return counter;
}

console.log(countPositive([10, -5, 20, 0, 30]));
console.log(countPositive([-1, -2, -3, 5]));
console.log(countPositive([1, 2, 3, 4]));
console.log(countPositive([-5, 0, -10]));
