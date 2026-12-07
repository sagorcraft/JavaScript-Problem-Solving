// Challenge 04
// Challenge: Find Three Numbers With Maximum Sum

// একটি array দেওয়া থাকবে। তোমাকে array-এর যেকোনো তিনটি আলাদা element নির্বাচন করে তাদের মধ্যে সবচেয়ে বড় possible sum return করতে হবে।
// function findMaximumTripletSum(numbers) {
//   // তোমার code
// }
// Rules
// 1. তিনটি Nested for loop ব্যবহার করবে।
// 2. তিনটি আলাদা index নির্বাচন করবে।
// 3. Math.max() এবং sort() ব্যবহার করা যাবে না।
// 4. if condition ব্যবহার করবে।
// 5. সবচেয়ে বড় sum-টি return করবে।
// 6. Array-তে তিনটির কম element থাকলে null return করবে।
// Hint: Challenge 03-এর Triplets Logic ব্যবহার করবে। তবে এবার সব triplet-এর sum result-এ রাখার প্রয়োজন নেই। শুধু সবচেয়ে বড় sum track করতে হবে।

function findMaximumTripletSum(numbers) {
  let maxSum = -Infinity;
  if (numbers.length < 3) {
    return null;
  }
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        let sum = numbers[i] + numbers[j] + numbers[k];
        if (sum > maxSum) {
          maxSum = sum;
        }
      }
    }
  }
  return maxSum;
}

console.log(findMaximumTripletSum([1, 5, 3, 9, 2]));
console.log(findMaximumTripletSum([10, 20, 30, 40]));
console.log(findMaximumTripletSum([-5, -2, -8, -1]));
console.log(findMaximumTripletSum([4, 4, 4, 4]));
console.log(findMaximumTripletSum([4, 4]));
