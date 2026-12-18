// প্রশ্ন: Todo Summary
// আপনার কাছে একটা todo-র array আছে:

// const todos = [
//   { id: 1, title: "Learn Node.js", completed: true,  priority: "high" },
//   { id: 2, title: "Build Todo API", completed: false, priority: "high" },
//   { id: 3, title: "Push to GitHub", completed: false, priority: "low" },
//   { id: 4, title: "Learn MongoDB", completed: true,  priority: "medium" },
//   { id: 5, title: "Write tests", completed: false, priority: "medium" },
// ];
// একটা function summarize(todos) লিখুন, যেটা এই ধরনের object ফেরত দেবে:

// {
//   total: 5,
//   completed: 2,
//   pending: 3,
//   byPriority: { high: 2, low: 1, medium: 2 },
//   pendingTitles: ["Build Todo API", "Push to GitHub", "Write tests"]
// }
// শর্ত
// for loop ব্যবহার করবেন না। filter, map বা reduce ব্যবহার করুন। byPriority বানাতে reduce লাগবে।

// Array খালি হলেও function যেন ভুল না করে। তখন সব count 0, byPriority খালি object {} আর pendingTitles খালি array হবে।

// ================ summarize todos =========================
const todos = [
  { id: 1, title: "Learn Node.js", completed: true, priority: "high" },
  { id: 2, title: "Build Todo API", completed: false, priority: "high" },
  { id: 3, title: "Push to GitHub", completed: false, priority: "low" },
  { id: 4, title: "Learn MongoDB", completed: true, priority: "medium" },
  { id: 5, title: "Write tests", completed: false, priority: "medium" },
];
function summarize(todos) {
  const order = { high: 0, medium: 1, low: 2 };

  const pending = todos.filter((t) => !t.completed);

  return {
    total: todos.length,
    completed: todos.length - pending.length,
    pending: pending.length,
    byPriority: todos.reduce((acc, t) => {
      acc[t.priority] = (acc[t.priority] || 0) + 1;
      return acc;
    }, {}),
    pendingTitles: [...pending]
      .sort((a, b) => order[a.priority] - order[b.priority])
      .map((t) => t.title),
  };
}

console.log(summarize(todos));
