// Select the necessary DOM elements
const btn = document.querySelector(".add-task"); // The 'Add Task' button
let txt = document.querySelector(".new-task"); // The input field where new task is typed
const Divstasks = document.querySelector(".todo-list"); // The container where tasks will be listed

// Add event listener to the 'Add Task' button to trigger the 'add' function
btn.addEventListener("click", add);

// Function to add a new task
function add() {
  // Get the text input from the 'new-task' field
  const newtxt = document.querySelector(".new-task").value.trim();

  // If the input is empty, do nothing
  if (newtxt === "") {
    return; // Stop further execution if the task is empty
  }

  // Check if the task already exists in the list
  const existingTasks = Array.from(Divstasks.children); // Get all list items (tasks) from the DOM
  for (let task of existingTasks) {
    if (task.innerText.includes(newtxt)) {
      alert("This task already exists in your list!"); // Alert user if task is already added
      return; // Stop further execution if task already exists
    }
  }

  // Create a new list item (<li>) for the task
  const lists = document.createElement("li");

  // Create a new 'delete' button for this task
  const BtnDel = document.createElement("button");

  // Create a text node for the button that says "delete"
  const txtBtn = document.createTextNode("delete");

  // Set the inner text of the list item to the task text
  lists.innerText = newtxt;

  // Apply styling to the 'delete' button
  BtnDel.style.cssText =
    "padding:6px 14px; border-radius: 10px;color:white; background-color: #311b92;border:none;cursor: pointer;";

  // Apply styling to the task list item
  lists.style.cssText =
    "background-color: azure;list-style: none;padding:10px;background-color:#051937 ;color: white;font-size: 17px; margin: 10px 0;  display: flex;justify-content: space-between; border-radius: 10px;";

  // Append the new task (list item) to the 'todo-list' container
  document.querySelector(".todo-list").appendChild(lists);

  // Append the 'delete' button to the task list item
  lists.appendChild(BtnDel);

  // Append the "delete" text to the delete button
  BtnDel.appendChild(txtBtn);

  // Add an event listener to the delete button to remove the task when clicked
  BtnDel.addEventListener("click", function () {
    localStorage.removeItem("input-value"); // Remove the task from local storage
    lists.remove(); // Remove the task from the DOM
  });

  // Save the new task to local storage so it persists across page reloads
  window.localStorage.setItem("input-value", newtxt);

  // Clear the input field after adding the task
  txt.value = "";
}

// Focus the input field when the page loads
window.onload = function () {
  txt.focus(); // Automatically focuses on the input field to start typing
};
