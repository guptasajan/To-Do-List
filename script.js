// document.addEventListener('DOMContentLoaded', () => {


//     const todoInput = document.getElementById("todo-input");
//     const addTaskButton = document.getElementById("add-task-btn");
//     const todoList = document.getElementById("todo-list");

//     let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
//     tasks.forEach((task) => renderTask(task));
//     addTaskButton.addEventListener("click", () => {
//         const taskText = todoInput.value.trim();
//         if (taskText === "") return;

//         const newTask = {
//             id: Date.now(),
//             text: taskText,
//             completed: false,
//         };
//         tasks.push(newTask);
//         saveTask();
//         renderTask(newTask);
//         todoInput.value = "";
//         console.log(tasks);
//     });

//     function renderTask(task) {
//         const li = document.createElement('li')
//         li.setAttribute('data-id', task.id)
//         if (task.completed) li.classList.add('completed')
//         li.innerHTML = `
//         <span>${task.text}</span>
//         <button>delete</button>
//         `;
//         li.addEventListener('click', (e) => {
//             if (e.target.tagName === 'BUTTON') return;
//             task.completed = !task.completed
//             li.classList.toggle('completed');
//             saveTask();
//         })
//         li.querySelector('button').addEventListener('click', (e) => {
//             e.stopPropagation();
//             tasks = tasks.filter(t => t.id !== task.id)
//             li.remove();
//             saveTask();
//         })
//         todoList.appendChild(li);
//     }

//     function saveTask() {
//         localStorage.setItem("tasks", JSON.stringify(tasks));
//     }
// })


document.addEventListener("DOMContentLoaded", () => {

    const todoInput = document.getElementById("todo-input");
    const addTaskButton = document.getElementById("add-task-btn");
    const todoList = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Render saved tasks
    tasks.forEach(task => renderTask(task));

    // Add task button
    addTaskButton.addEventListener("click", addTask);

    // Enter key support
    todoInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addTask();
        }
    });

    function addTask() {

        const taskText = todoInput.value.trim();

        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);

        saveTasks();
        renderTask(newTask);

        todoInput.value = "";
    }

    function renderTask(task) {

        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-left">
                <span class="task-text">${task.text}</span>
            </div>

            <div class="actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="delete-btn">
                    Delete
                </button>
            </div>
        `;

        // Complete task
        li.querySelector(".complete-btn").addEventListener("click", () => {

            task.completed = !task.completed;

            saveTasks();

            li.classList.toggle("completed");

            li.querySelector(".complete-btn").textContent =
                task.completed ? "Undo" : "Done";
        });

        // Delete task
        li.querySelector(".delete-btn").addEventListener("click", () => {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            li.remove();
        });

        todoList.appendChild(li);
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

});