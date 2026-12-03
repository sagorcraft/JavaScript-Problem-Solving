// Problem: Count Odd Numbers

// একটি countOddNumbers(n) function তৈরি করো।
// Function-টি 1 থেকে n পর্যন্ত কতগুলো Odd Number আছে, তা গণনা করে return করবে।

// console.log(countOddNumbers(10)); // 5
// console.log(countOddNumbers(20)); // 10
// console.log(countOddNumbers(5));  // 3
// console.log(countOddNumbers(1));  // 1

// শর্ত:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - % operator দিয়ে Odd Number চেক করবে।
// - Counter variable ব্যবহার করবে।
// Hint: Even Number-এর condition ছিল i % 2 === 0। এবার Odd Number-এর condition কী হবে, সেটা নিজে চিন্তা করো।

function countOddNumbers(n) {
  let counter = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 1) {
      counter++;
    }
  }
  return counter;
}

console.log(countOddNumbers(10));
console.log(countOddNumbers(20));
console.log(countOddNumbers(5));
console.log(countOddNumbers(1));
