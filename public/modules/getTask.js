async function getTask(){
    const target = document.getElementsByTagName("tbody")[0];
    const res = await fetch('/task');
    const data = await res.json();

    if(res.ok){
        target.innerHTML = data.map(row=>{
            return `
                <tr id="task-id-${row.id}">
                    <td class="check-column">
                        <div class="check-button-container">
                            <button class="check-button${row.finished==1?' checked':''}" onClick="checkTask(${row.id})" />
                        </div>
                    </td>
                    <td class="task-id">${row.id}</td>
                    <td class="task-title">
                        <span>${row.title}</span>
                        <div class="task-description">${row.description}</div>
                    </td>
                    <td class="button-column">
                        <div>
                            <button class="show-desc-task-button" onClick="showDescTask(${row.id})">Show</button>
                            <button class="edit-task-button" onClick="editTask(${row.id})">Edit</button>
                            <button class="delete-task-button" onClick="deleteTask(${row.id})">Delete</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }
}

export default getTask;