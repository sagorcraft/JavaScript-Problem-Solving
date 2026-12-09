// Problem 47 :Find Common Elements in Two Arrays

// একটি function findCommonElements(arr1, arr2){} তৈরি করবে, যেটি দুটি array-এর মধ্যে common elements খুঁজে বের করবে।\
// Rules:
// - for loop ব্যবহার করবে।
// - Nested for loop ব্যবহার করতে পারবে।
// - Set, filter(), includes(), reduce() ব্যবহার করবে না।
// - Result-এ প্রতিটি common number একবারই থাকবে।
// - Original array পরিবর্তন করা যাবে না।

function findCommonElements(arr1, arr2) {
  let arr = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        let isExist = false;
        for (let k = 0; k < arr.length; k++) {
          if (arr1[i] === arr[k]) {
            isExist = true;
            break;
          }
        }
        if (!isExist) {
          arr.push(arr1[i]);
        }
      }
    }
  }
  return arr;
}

console.log(findCommonElements([1, 2, 3, 4], [3, 4, 5, 6]));
console.log(findCommonElements([10, 20, 30], [20, 30, 40]));
console.log(findCommonElements([1, 2, 3], [4, 5, 6]));
console.log(findCommonElements([5, 5, 6, 7], [5, 7, 8]));
console.log(findCommonElements([], [1, 2, 3]));
