const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

const filterButtons =
document.querySelectorAll(".filter-btn");

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

let currentFilter = "all";

renderTasks();

addBtn.addEventListener("click", addTask);

function addTask(){

    const text =
    taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed:false
    });

    saveTasks();

    renderTasks();

    taskInput.value="";
}

function renderTasks(){

    taskList.innerHTML="";

    let filteredTasks = tasks;

    if(currentFilter === "active"){

        filteredTasks =
        tasks.filter(
            task => !task.completed
        );
    }

    if(currentFilter === "completed"){

        filteredTasks =
        tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach(task=>{

        const li =
        document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`
            <span>${task.text}</span>

            <div>

            <button
            class="complete-btn"
            data-id="${task.id}">
            ✓
            </button>

            <button
            class="delete-btn"
            data-id="${task.id}">
            X
            </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

taskList.addEventListener("click", function(e){

    const id =
    Number(e.target.dataset.id);

    if(
        e.target.classList.contains(
            "delete-btn"
        )
    ){

        tasks =
        tasks.filter(
            task => task.id !== id
        );

        saveTasks();

        renderTasks();
    }

    if(
        e.target.classList.contains(
            "complete-btn"
        )
    ){

        tasks.forEach(task=>{

            if(task.id === id){

                task.completed =
                !task.completed;

            }

        });

        saveTasks();

        renderTasks();
    }

});

filterButtons.forEach(button=>{

    button.addEventListener(
        "click",
        function(){

            currentFilter =
            this.dataset.filter;

            renderTasks();

        }
    );

});