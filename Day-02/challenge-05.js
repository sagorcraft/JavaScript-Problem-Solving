// Problem: Reverse Counting

// একটি reverseCount(n) function তৈরি করো, যেটি n থেকে শুরু করে 1 পর্যন্ত উল্টোভাবে সংখ্যা print করবে।
// শর্ত:
// - অবশ্যই for loop ব্যবহার করতে হবে।
// - console.log() দিয়ে প্রতিটি সংখ্যা print করতে হবে।
// - return ব্যবহার করার প্রয়োজন নেই।

function reverseCount(n) {
    for(let i= n; i>=1; i--) {
        console.log(i); 
    }
}
reverseCount(5)
reverseCount(10)