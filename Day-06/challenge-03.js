// Challenge 03: Remove Duplicates

// একটি Function তৈরি করো removeDuplicates(numbers) নামে।

// কাজ: একটি Array থেকে Duplicate Number বাদ দিয়ে নতুন Array return করতে হবে।
// Rules:
// 1. for loop ব্যবহার করবে।
// 2. নতুন Empty Array তৈরি করবে।
// 3. Set, filter(), includes() ব্যবহার করবে না।
// 4. Original Array পরিবর্তন করবে না।
// 5. প্রতিটি Number শুধু একবার থাকবে।
// Hint:
// এই Challenge-এ তোমার আগের Challenge-এর Logic-ই কাজে লাগবে।

// তবে এবার Nested Loop দিয়ে Duplicate খোঁজার প্রয়োজন নেই। প্রতিটি Number নতুন Array-তে আগে থেকেই আছে কি না check করতে হবে।

function removeDuplicates(numbers) {
  let emptyAry = [];
  for (let i = 0; i < numbers.length; i++) {
    let isExist = false;
    for (let k = 0; k < emptyAry.length; k++) {
      if (emptyAry[k] === numbers[i]) {
        isExist = true;
      }
    }
    if (!isExist) {
      emptyAry.push(numbers[i]);
    }
  }

  return emptyAry;
}

console.log(removeDuplicates([1, 2, 3, 2, 4, 1]));
console.log(removeDuplicates([5, 5, 5, 5]));
console.log(removeDuplicates([1, 2, 3, 4]));
console.log(removeDuplicates([10, 20, 10, 30, 20, 40]));
