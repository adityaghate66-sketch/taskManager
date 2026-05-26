const input = document.getElementById("taskInput");
const addbtn=document.getElementById("addTaskButton")
const li=document.getElementById("taskList")
const deletebt=document.getElementById("deleteTask")
const selectbtn=document.getElementById("selectTask")
addbtn.addEventListener("click",()=>{
    if(input.value.trim()!==""){
        const task=document.createElement("li")
        const box=document.createElement("input")
        box.type="checkbox"
        box.classList.add("hidden")
        const span=document.createElement("span")
        span.textContent=""+input.value
        task.appendChild(box)
        task.appendChild(span)
        li.appendChild(task)
        input.value=""
    }
})

selectbtn.addEventListener("click",()=>{
    SelectionMode=true
    const tasks=document.querySelectorAll("#taskList input[type='checkbox']")
    tasks.forEach(tsk=>{
        tsk.classList.remove("hidden")
    })

})

deletebt.addEventListener("click",()=>{
    const tasks=document.querySelectorAll("#taskList li")
    tasks.forEach(task=>{
        const checkbox=task.querySelector("input[type='checkbox']")
        if(checkbox.checked){
            task.remove()
        }
    })
})
