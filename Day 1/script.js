const input = document.querySelector("#taskInput");
const btn = document.querySelector("#addBtn");
const tasklist = document.querySelector("#taskList")
function addtasklist()
{
    const li = document.createElement("li");
    li.textContent=input.value
    const deletebtn = document.createElement("button");
    deletebtn.textContent="Delete";
    li.appendChild(deletebtn);
    tasklist.appendChild(li);
    input.value="";
    deletebtn.addEventListener("click",() =>
    {
        li.remove();
    });
}



btn.addEventListener("click", addtasklist);
input.addEventListener("keydown",(event) =>
{
    if(event.key=="Enter")
    {
        addtasklist();
    }
}
)