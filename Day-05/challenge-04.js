// Challenge 04: Count Vowels in a String
// একটি function তৈরি করো countVowels(str) নামে।

// কাজ: একটি String-এর মধ্যে মোট কয়টি Vowel (a, e, i, o, u) আছে তা count করে return করতে হবে।
// Rules:
// - for loop ব্যবহার করবে।
// - if condition ব্যবহার করবে।
// - toLowerCase() ব্যবহার করতে পারবে।
// - includes() এবং filter() ব্যবহার করবে না।

function countVowels(str) {
  let strVowel = 0;
  for (let i = 0; i < str.length; i++) {
    let findVowel = str[i].toLowerCase();
    if (
      findVowel === "a" ||
      findVowel === "e" ||
      findVowel === "i" ||
      findVowel === "o" ||
      findVowel === "u"
    ) {
      strVowel++;
    }
  }
  return strVowel;
}

console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels("programming"));
console.log(countVowels("sky"));
