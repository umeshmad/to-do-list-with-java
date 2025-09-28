const addbtn=document.getElementById("addBtn");
const taskinput=document.getElementById("taskInput");
const tasklist=document.getElementById("taskList");

addbtn.addEventListener("click",()=>{
    const tasktext=taskinput.value.trim();

if(tasktext==""){
    alert("Please enter the task");
    return;
}
const li=document.createElement("li");
li.textContent=tasktext;

li.addEventListener("click",()=>{
    li.classList.toggle("done")
});
const delbtn=document.createElement("button");
delbtn.textContent="x";
delbtn.classList.add("delete");
delbtn.addEventListener("click",(e)=>{
    e.stopPropagation();
    tasklist.removeChild(li);
});
li.appendChild(delbtn);
tasklist.appendChild(li);

});
