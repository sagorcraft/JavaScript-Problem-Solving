// Problem: Find the Second Largest Number

// একটি findSecondLargest(numbers) function তৈরি করো, যেটি Array-এর দ্বিতীয় বৃহত্তম Number খুঁজে return করবে।
// console.log(findSecondLargest([10, 20, 5, 40, 15])); // 20
// console.log(findSecondLargest([3, 8, 2, 9, 1]));     // 8
// console.log(findSecondLargest([100, 50, 200]));      // 100
// console.log(findSecondLargest([5, 10, 15, 20]));     // 15
// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - sort() ব্যবহার করা যাবে না।
// - দ্বিতীয় বৃহত্তম Number খুঁজতে হবে।
// Hint:

// এবার দুটি variable নিয়ে চিন্তা করো:
// let largest = -Infinity;
// let secondLargest = -Infinity;
// প্রতিটি Number check করে এই দুটি variable update করতে হবে।

// মনে রাখবে, এখানে দ্বিতীয় বৃহত্তম বলতে দ্বিতীয় ভিন্ন বৃহত্তম Number বোঝানো হচ্ছে।

function findSecondLargest(numbers) {
  let largest = -Infinity;
  let secondLargest = -Infinity;
  for (let i = 0; i < numbers.length; i++) {
    let current = numbers[i];
    if (current > largest) {
      secondLargest = largest;
      largest = current;
    } else if (current > secondLargest && current < largest) {
      secondLargest = current;
    }
  }
  return secondLargest;
}

console.log(findSecondLargest([10, 20, 5, 40, 15]));
console.log(findSecondLargest([3, 8, 2, 9, 1]));
console.log(findSecondLargest([100, 50, 200]));
console.log(findSecondLargest([5, 10, 15, 20]));
console.log(findSecondLargest([10, 10, 8, 8, 5]));
