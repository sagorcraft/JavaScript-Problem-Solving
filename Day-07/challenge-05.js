// Challenge 05
// Find Elements That Appear More Than Once

// একটি array দেওয়া থাকবে। তোমাকে এমন একটি নতুন array return করতে হবে, যেখানে শুধু সেই number-গুলো থাকবে যেগুলো একবারের বেশি এসেছে। Duplicate number result-এ একবারই থাকবে।
// function findRepeatedElements(numbers) {
//   // তোমার code
// }
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. counter ব্যবহার করবে।
// 4. if condition ব্যবহার করবে।
// 5. filter(), Set, Map, includes(), indexOf() ব্যবহার করা যাবে না।
// 6. Duplicate number result-এ একবারের বেশি রাখা যাবে না।

function findRepeatedElements(numbers) {
  let result = [];
  for (let i = 0; i < numbers.length; i++) {
    let counter = 0;
    for (let k = 0; k < numbers.length; k++) {
      if (numbers[i] === numbers[k]) {
        counter++;
      }
    }
    if (counter > 1) {
      let isExist = false;
      for (let k = 0; k < result.length; k++) {
        if (result[k] === numbers[i]) {
          isExist = true;
          break;
        }
      }
      if (!isExist) {
        result.push(numbers[i]);
      }
    }
  }

  return result;
}

console.log(findRepeatedElements([1, 2, 2, 3, 4, 4, 5]));
console.log(findRepeatedElements([5, 5, 5, 2, 3, 3]));
console.log(findRepeatedElements([1, 2, 3, 4]));
console.log(findRepeatedElements([7, 7, 8, 8]));
