
// 1. Find HTML elements
const input = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// 2. Listen for button clicks
addButton.addEventListener("click", function() {

    // 3. Get the input value
    const taskName = input.value.trim();

    // 4. Check if input is empty
    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    // 5. Create a new list item
    const li = document.createElement("li");

    li.textContent = taskName;

    // 6. Mark task as completed
    li.addEventListener("click", function() {
        li.classList.toggle("done");
    });

    // 7. Create delete button
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function(event) {
        event.stopPropagation();
        li.remove();
    });

    // 8. Add delete button to list item
    li.appendChild(deleteButton);

    // 9. Add task to the page
    taskList.appendChild(li);

    // 10. Clear input
    input.value = "";
});