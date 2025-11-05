async function deleteTask(id){
    const res = await fetch(`/task/${id}`, {
        method: "DELETE",
        body: id
    })
    .then(()=>{
        document.getElementById(`task-id-${id}`).remove();
    });
}