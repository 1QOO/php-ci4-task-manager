function editTask(row){
    document.getElementsByClassName("edited")[0]?.removeAttribute("class");
    const idField = document.getElementById("id");
    const titleField = document.getElementById("title");
    const descField = document.getElementById("description");
    const editedTaskRow = document.getElementById(`task-id-${row}`);
    const addButton = document.getElementById("add-task-button");
    const editButtonContainer = document.getElementById("edit-button-container");

    idField.value = editedTaskRow.children[1].innerHTML;
    titleField.value = editedTaskRow.children[2].children[0].innerHTML;
    descField.value = editedTaskRow.children[2].children[1].innerHTML;

    editedTaskRow.setAttribute("class", "edited");

    addButton.style.display = "none";
    editButtonContainer.style.display = "flex";
}

async function submitEditedTask() {
    const id = document.getElementById("id");
    const title = document.getElementById("title");
    const desc = document.getElementById("description");
    const payload = {
        id: id.value,
        title: title.value,
        description : desc.value
    }

    const res = await fetch(`/task/${id.value}`,{
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    })
    if(res.ok)
        await res.json()
        .then(data=>{
            const updatedRow = document.getElementById(`task-id-${data.id}`);

            updatedRow.children[2].children[0].innerHTML = data.title;
            updatedRow.children[2].children[1].innerHTML = data.description;
        });
}

function cancelEditingTask(){
    document.getElementById("id").value = ""
    document.getElementsByClassName("edited")[0].removeAttribute("class");
    document.getElementById("add-task-button").style.display = "block";
    document.getElementById("edit-button-container").style.display = "none";
}