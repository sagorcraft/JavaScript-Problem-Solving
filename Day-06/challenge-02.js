// Challenge 02: Find Duplicate Numbers
// একটি function তৈরি করো findDuplicates(numbers) নামে।
// কাজ: Array-এর মধ্যে যেসব Number একাধিকবার আছে, সেগুলো একটি নতুন Array-তে return করতে হবে।
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. Nested for loop ব্যবহার করতে পারবে।
// 3. নতুন একটি empty Array তৈরি করবে।
// 4. Set, filter(), includes() ব্যবহার করবে না।
// 5. একই Duplicate Number result-এ একবারই থাকবে।
// Hint:

// এবার একটু চিন্তা করতে হবে:
// - প্রথম loop দিয়ে একটি Number নেবে।
// - দ্বিতীয় loop দিয়ে তার পরের Number-গুলোর সঙ্গে compare করবে।
// - Duplicate পেলে নতুন Array-তে যোগ করবে।
// - একই Number যেন result-এ দ্বিতীয়বার না আসে, সেটাও নিশ্চিত করতে হবে।

function findDuplicates(numbers) {
  let abc = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] === numbers[j]) {
        let isExist = false;
        for (let k = 0; k < abc.length; k++) {
          if (abc[k] === numbers[i]) {
            isExist = true;
          }
        }
        if (!isExist) {
          abc.push(numbers[i]);
        }
      }
    }
  }
  return abc;
}

console.log(findDuplicates([1, 2, 3, 2, 4, 1]));
console.log(findDuplicates([5, 5, 5, 5, 4, 5, 3, 4]));
console.log(findDuplicates([1, 2, 3, 4]));
console.log(findDuplicates([10, 20, 10, 30, 20, 40]));
