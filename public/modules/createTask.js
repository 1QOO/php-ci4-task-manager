async function createTask() {
    const target = document.getElementsByTagName("tbody")[0];
    const title = document.getElementById("title");
    const description = document.getElementById("description");
    const payload = {
        title: title.value,
        description: description.value
    }

    const res = await fetch('/task', {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });

    if(res.ok){
        res.json().then(data=>{
            console.log(data);

            const checkColumn =  document.createElement("td");
            idColumn.setAttribute("class", "check-column");
            
            const checkButtonContainer = document.createElement("div");
            checkButtonContainer.setAttribute("class", "check-button-container");
            
            const checkButton = document.createElement("button");
            checkButton.setAttribute("class", "check-button");
            checkButton.setAttribute("onClick", checkTask(data.id));
            checkColumn.appendChild(checkButton);
            checkColumn.appendChild(checkButtonContainer);

            const idColumn =  document.createElement("td");
            idColumn.setAttribute("class", "task-id");
            idColumn.innerHTML = data.id;

            const titleColumn = document.createElement("td");
            titleColumn.setAttribute("class", "task-title");

            const titleSpan = document.createElement("span");
            titleSpan.innerHTML = data.title;
            titleColumn.appendChild(titleSpan);

            const descDiv = document.createElement("div");
            descDiv.innerHTML = data.description;
            titleColumn.appendChild(descDiv);

            const buttonColumn = document.createElement("td");
            descDiv.setAttribute("class", "button-column");

            const showDescTask = document.createElement("button");
            showDescTask.setAttribute("class", "show-desc-task-button");
            showDescTask.setAttribute("onClick", `showDescTask(${data.id})`);
            showDescTask.innerHTML = "Detail";

            const editTaskButton = document.createElement("button");
            editTaskButton.setAttribute("class", "edit-task-button");
            editTaskButton.setAttribute("onClick", `editTask(${data.id})`);
            editTaskButton.innerHTML = "Edit";

            const deleteTaskButton = document.createElement("button");
            deleteTaskButton.setAttribute("class", "delete-task-button");
            deleteTaskButton.setAttribute("onClick", `deleteTask(${data.id})`);
            deleteTaskButton.innerHTML = "Delete";

            buttonColumn.appendChild(deleteTaskButton);
            buttonColumn.appendChild(editTaskButton);
            
            const newRow = document.createElement("tr")
            newRow.setAttribute("id", `task-id-${data.id}`);
            [checkColumn, idColumn, titleColumn, buttonColumn].map(Child=>{
                newRow.appendChild(Child);
            });

            target.appendChild(newRow);
            descDiv.setAttribute("class", "task-description");
        });
    }
    title.value = "";
    description.value = "";
}

function showDescTask(id){
    const displayedDesc = document.getElementById("show-desc");
    const displayedDescId = displayedDesc?.parentElement.previousElementSibling.innerHTML;

    if(displayedDesc){
        displayedDesc.parentElement.nextElementSibling.children[0].children[0].innerHTML = "Show";
    }

    if(id != displayedDescId){
        document.getElementById(`task-id-${id}`)
        .children[2]
        .children[1]
        .setAttribute("id", "show-desc");

        document.getElementById(`task-id-${id}`)
        .children[3]
        .children[0]
        .children[0]
        .innerHTML = "Hide";
    }
    
    displayedDesc?.removeAttribute("id");
}

async function checkTask(id){
    const check = document.getElementById(`task-id-${id}`)
    .children[0]
    .children[0]
    .children[0];

    const finished = check.getAttribute("class")=="check-button"?true:false;

    const res = await fetch(`/task/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "id": id,
            "finished": finished
        })
    });

    if(res.ok){
        check.setAttribute("class", `check-button ${finished?"checked":""}`);
    }
}