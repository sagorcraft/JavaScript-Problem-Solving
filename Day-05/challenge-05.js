// Challenge 05: Reverse a String
// একটি function তৈরি করো reverseString(str) নামে।
// কাজ: একটি String উল্টো করে return করতে হবে।
// Rules:
// - for loop ব্যবহার করবে।
// - নতুন একটি empty String তৈরি করবে।
// - reverse() ব্যবহার করবে না।
// - Original String পরিবর্তন করবে না।
// Hint: এবার loop-টি উল্টো দিক থেকে চালাতে হবে। অর্থাৎ, শেষ index থেকে শুরু করে 0 পর্যন্ত।

function reverseString(str) {
  let newstr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    newstr += str[i];
  }
  return newstr;
}

console.log(reverseString("hello"));
console.log(reverseString("javascript"));
console.log(reverseString("sagor"));
console.log(reverseString("12345"));
