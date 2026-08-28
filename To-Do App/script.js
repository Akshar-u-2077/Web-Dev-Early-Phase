const input =document.getElementById("input-box");
const lists = document.getElementById("list-container");
const btn=document.querySelector("button");


function addtask(){
    if(input.value==='')
    {
        alert("Cannot Add Empty task");
    }
    else{
        const li = document.createElement("li");
        li.textContent = input.value;
        lists.appendChild(li);
        input.value='';
        let span = document.createElement("span");
        span.textContent="\u00d7";
        li.appendChild(span);
        
    }
    savedata();
}

btn.addEventListener("click", addtask);


lists.addEventListener("click",function(event)
{
    if(event.target.tagName ==="LI")
        {
            event.target.classList.toggle("checked");
        }
    else if(event.target.tagName ==="SPAN")
    {
        event.target.parentElement.remove();
    }
    savedata();
    
},false);
function savedata()
{
    localStorage.setItem("data",lists.innerHTML);
}

function displaydata()
{
    lists.innerHTML=localStorage.getItem("data");
}
displaydata();