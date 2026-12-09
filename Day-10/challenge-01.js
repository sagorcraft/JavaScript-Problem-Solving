// Problem 46 : Find Frequency of Each Number

// একটি Number Array দেওয়া থাকবে। তোমার কাজ হলো প্রতিটি Number Array-তে কতবার আছে, সেটি count করা।

// Function তৈরি করবে:
// function countFrequency(numbers) {
//   // তোমার code
// }

// Rules & Restrictions:
// - for loop ব্যবহার করবে।
// - Nested for loop ব্যবহার করতে পারবে।
// - if condition ব্যবহার করবে।
// - Map, Set, filter(), reduce() ব্যবহার করা যাবে না।
// - প্রতিটি Unique Number-এর frequency একবারই দেখাবে।
// - Original Array পরিবর্তন করা যাবে না।
// Hint (প্রয়োজন হলে):

// তোমার দুটি Array লাগতে পারে:
// let result = [];
// let visited = [];

// চিন্তা করো:
// 1. প্রথম loop দিয়ে একটি number নেবে।
// 2. Number-টি আগে count করা হয়েছে কি না check করবে।
// 3. আগে count না করা হলে count = 0 দিয়ে শুরু করবে।
// 4. আরেকটি loop দিয়ে পুরো Array-তে ওই number কতবার আছে count করবে।
// 5. শেষে result-এ object push করবে।

function countFrequency(numbers) {
  let result = [];
  let visited = [];
  for (let i = 0; i < numbers.length; i++) {
    let isVisited = false;
    for (let v = 0; v < visited.length; v++) {
      if (numbers[i] === visited[v]) {
        isVisited = true;
      }
    }
    let count = 0;
    if (!isVisited) {
      for (let j = 0; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
          count++;
        }
      }
      visited.push(numbers[i]);
      result.push({ number: numbers[i], count: count });
    }
  }
  return result;
}

console.log(countFrequency([1, 2, 2, 3, 1, 4, 2]));
console.log(countFrequency([5, 5, 5, 5]));
console.log(countFrequency([1, 2, 3, 4]));
console.log(countFrequency([10, 20, 10, 30, 20, 10]));
console.log(countFrequency([]));
