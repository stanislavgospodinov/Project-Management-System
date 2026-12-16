const task = {
  id: 1,
  title: "Create login page",
  description: "Implement user login functionality",
  status: "todo",
  priority: "high",
  assignee: "Stanislav",
  estimatedHours: 4,
  createdAt: new Date(),
  tags: ["frontend", "authentication"],
};

console.log(task);
console.log(task.title);
console.log(task["priority"]);

task.status = "in-progress";
task.estimatedHours = 6;
task.updatedAt = new Date();

console.log(task);

task.status = "completed";

function checkIsCompleted() {
  const isCompleted = task.status === "completed";
  return isCompleted;
}

task.status = "todo";
console.log(checkIsCompleted());

task.status = "in-progress";
console.log(checkIsCompleted());

task.status = "completed";
console.log(checkIsCompleted());
