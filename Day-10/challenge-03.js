// Problem 48 : Find Longest Consecutive Sequence
// একটি array দেওয়া থাকবে। তোমাকে array-এর মধ্যে সবচেয়ে বড় consecutive sequence-এর length বের করতে হবে।

// Consecutive মানে পরপর সংখ্যা। যেমন: 1, 2, 3, 4।

// Function:
// function findLongestConsecutive(numbers) {
//   // তোমার code
// }

// Rules:
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. sort(), Set, Map ব্যবহার করবে না।
// 4. Original array পরিবর্তন করা যাবে না।
// 5. Consecutive sequence-এর length return করবে।

function findLongestConsecutive(numbers) {
  let longest = 0;

  for (let i = 0; i < numbers.length; i++) {
    let currentNumber = numbers[i];
    let count = 1;
    let found = true;

    while (found) {
      found = false;
      for (let k = 0; k < numbers.length; k++) {
        if (numbers[k] === currentNumber + 1) {
          currentNumber++;
          count++;
          found = true;
          break;
        }
      }
    }
    if (count > longest) {
      longest = count;
    }
  }

  return longest;
}

// Test cases
console.log(findLongestConsecutive([100, 4, 200, 1, 3, 2]));
console.log(findLongestConsecutive([1, 2, 3, 4, 5]));
console.log(findLongestConsecutive([10, 5, 12, 3, 55, 4, 11]));
console.log(findLongestConsecutive([1, 1, 2, 2, 3, 3]));
console.log(findLongestConsecutive([10, 30, 50]));
console.log(findLongestConsecutive([]));
console.log(findLongestConsecutive([-3, -2, -1, 0, 1]));
