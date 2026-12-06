// Challenge 02
//  Count Frequency of Each Number

// একটি Array দেওয়া থাকবে। প্রতিটি Number কতবার আছে, সেটি count করতে হবে।
// একটি ফাংশন তৈরি করো countFrequency(numbers) নামে
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. if condition ব্যবহার করবে।
// 4. Map, Set, filter(), reduce() ব্যবহার করবে না।
// 5. প্রতিটি unique number-এর frequency একবারই দেখাবে।

function countFrequency(numbers) {
  let result = [];
  for (let i = 0; i < numbers.length; i++) {
    let counter = 0;
    let isExist = false;
    for (let k = 0; k < i; k++) {
      if (numbers[i] === numbers[k]) {
        isExist = true;
        break;
      }
    }
    if (!isExist) {
      for (let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
          counter++;
        }
      }
      //   result.push(`${numbers[i]} occurs ${counter} times`);
      result.push({
        number: numbers[i],
        frequency: counter,
      });
    }
  }

  return result;
}

console.log(countFrequency([1, 2, 2, 3, 1, 2]));
console.log(countFrequency([5, 5, 5, 5]));
console.log(countFrequency([10, 20, 30, 20, 10]));
console.log(countFrequency([1, 2, 3, 4]));
