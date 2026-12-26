const todos = [
  { id: 1, title: "Learn JavaScript", completed: true },
  { id: 2, title: "Build Todo App", completed: false },
  { id: 3, title: "Practice MongoDB", completed: true },
];

const completeTitles = todos
  .filter((todo) => todo.completed === true)
  .map((todo) => todo.title);

console.log(completeTitles);
