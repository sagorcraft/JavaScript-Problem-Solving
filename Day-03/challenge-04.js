// Problem: Find the Largest Number in an Array

// একটি findLargest(numbers) function তৈরি করো, যেটি একটি Array থেকে সবচেয়ে বড় Number খুঁজে return করবে।

// console.log(findLargest([10, 20, 5, 40, 15])); // 40
// console.log(findLargest([3, 8, 2, 9, 1]));     // 9
// console.log(findLargest([100, 50, 200]));     // 200
// console.log(findLargest([-5, -2, -10]));      // -2

// শর্ত:
// - for loop ব্যবহার করতে হবে।
// - if condition ব্যবহার করতে হবে।
// - Math.max() ব্যবহার করা যাবে না।
// - Array-এর সব Number check করতে হবে।

// Hint:
// প্রথমে Array-এর প্রথম Number-টিকে সবচেয়ে বড় ধরে নাও।
// let largest = numbers[0];
// এরপর loop দিয়ে বাকি Number-গুলোর সঙ্গে largest তুলনা করবে।

function findLargest(numbers) {
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }

  return largest;
}

console.log(findLargest([10, 20, 5, 40, 15]));
console.log(findLargest([3, 8, 2, 9, 1]));
console.log(findLargest([300, 50, 200]));
console.log(findLargest([-5, -2, -10]));
