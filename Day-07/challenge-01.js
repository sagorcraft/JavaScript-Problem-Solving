// Challenge 01
//  Find Largest Difference

// একটি Number Array দেওয়া থাকবে। তোমাকে Array-এর সবচেয়ে বড় এবং সবচেয়ে ছোট Number-এর পার্থক্য বের করতে হবে।
// Rules
// 1. for loop ব্যবহার করবে।
// 2. if condition ব্যবহার করবে।
// 3. Math.max() এবং Math.min() ব্যবহার করবে না।
// 4. sort() ব্যবহার করবে না।
// 5. Array পরিবর্তন (modify) করবে না।
// Hint
// Day 03-এর findLargest() এবং Day 04-এর findSmallest() Logic মনে করার চেষ্টা করো।

// তোমাকে দুটি variable তৈরি করতে হবে:
// let largest = numbers[0];
// let smallest = numbers[0];
// তারপর একটি for loop দিয়ে দুটিই খুঁজে বের করবে।

// শেষে:
// Largest − Smallest = Largest Difference

function findLargestDifference(numbers) {
  let largest = numbers[0];
  let smallest = numbers[0];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    } else if (numbers[i] < smallest) {
      smallest = numbers[i];
    }
  }

  return largest - smallest;
}

console.log(findLargestDifference([10, 5, 20, 8, 3]));
console.log(findLargestDifference([4, 2, 1, 3]));
console.log(findLargestDifference([50, 10, 90, 30]));
console.log(findLargestDifference([7, 7, 7, 7]));
