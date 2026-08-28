const list = document.querySelector("#list");

list.addEventListener("click",(event)=>
{
    console.log(event.target.tagName);
})