// Challenge 05
//  Find Second Smallest Number
// একটি Function তৈরি করো function findSecondSmallest(numbers) {}
// একটি array দেওয়া থাকবে। তোমাকে array-এর মধ্যে দ্বিতীয় সর্বনিম্ন (second distinct smallest) number খুঁজে বের করতে হবে।
// Rules:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - sort() ব্যবহার করবে না।
// - Math.min() ব্যবহার করবে না।
// - Duplicate number-কে আলাদা smallest হিসেবে গণনা করবে না।

function findSecondSmallest(numbers) {
  let smallest = numbers[0];
  let secondSmallest = Infinity;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < smallest) {
      secondSmallest = smallest;
      smallest = numbers[i];
    } else if (numbers[i] > smallest && numbers[i] < secondSmallest) {
      secondSmallest = numbers[i];
    }
  }

  return secondSmallest;
}

console.log(findSecondSmallest([10, 5, 20, 8, 3]));
console.log(findSecondSmallest([4, 2, 1, 3]));
console.log(findSecondSmallest([5, 5, 3, 2, 1]));
console.log(findSecondSmallest([10, 10, 20, 30]));
