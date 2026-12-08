// Find Second Largest Number
// Problem Description:
// তোমাকে একটি Number Array দেওয়া হবে। তোমার কাজ হলো Array থেকে দ্বিতীয় বৃহত্তম Unique Number খুঁজে বের করা।

// অর্থাৎ, Largest Number বাদ দিয়ে তার পরের সবচেয়ে বড় Number return করতে হবে।
// Requirements
// 1. একটি findSecondLargest(numbers) Function তৈরি করবে।
// 2. Array-এর দ্বিতীয় বৃহত্তম Unique Number return করবে।
// 3. Duplicate Number একবারই বিবেচনা করবে।
// 4. দ্বিতীয় বৃহত্তম Number না থাকলে null return করবে।
// 5. Negative Number থাকলেও সঠিকভাবে কাজ করতে হবে।
// Rules & Restrictions
// যেগুলো ব্যবহার করা যাবে না
// - sort()
// - Math.max()
// - Math.min()
// - Set

//   যেগুলো ব্যবহার করতে পারবে
// - for loop
// - if...else
// - Variables
// - Comparison Operators
// - return

// Hint (প্রয়োজন হলে)
// দুটি Variable ব্যবহার করতে পারো:
// let largest = -Infinity;
// let secondLargest = -Infinity;

function findSecondLargest(numbers) {
  let largest = -Infinity;
  let secondLargest = -Infinity;
  for (let num of numbers) {
    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num < largest) {
      secondLargest = num;
    }
  }
  if (secondLargest === -Infinity) {
    return null;
  }
  return secondLargest;
}

console.log(findSecondLargest([10, 20, 30, 40, 50]));
console.log(findSecondLargest([10, 50, 20, 50, 30]));
console.log(findSecondLargest([5, 5, 5, 5]));
console.log(findSecondLargest([-10, -5, -20, -2]));
console.log(findSecondLargest([100, 90]));
