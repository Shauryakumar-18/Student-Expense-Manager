let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
function filterTasks(filter){
    taskList.innerHTML="";
    if(filter==="completed"){
        tasks.filter(task=>task.completed===true).forEach(displayTask);
    }
    else if(filter==="pending"){
        tasks.filter(task=>task.completed===false).forEach(displayTask);
    }
    else{
        tasks.forEach(displayTask);

    }
    currentFilter=filter;




    


}

let cButton=document.querySelector("#completedBtn");
let pButton=document.querySelector("#pendingBtn");
let aButton=document.querySelector("#allBtn");
cButton.addEventListener("click",function(){
    filterTasks("completed");
});
pButton.addEventListener("click",function(){
    filterTasks("pending");

});
aButton.addEventListener("click",function(){
    filterTasks("all");
});

let currentFilter="all";


function displayTask(task){
    console.log("Tasks displayed");
    
     let li = document.createElement("li");
     if(task.completed===true){
        li.classList.add("completed");

     }

        
        let span = document.createElement("span");
        span.textContent = task.text;
        li.appendChild(span);

        
        let delbtn = document.createElement("button");
        delbtn.textContent = "Delete";
        delbtn.classList.add("delete-btn");
        li.appendChild(delbtn);

        
        delbtn.addEventListener("click", function (event) {
            event.stopPropagation();
            
            let index=tasks.findIndex(item=>item.id===task.id);
            tasks.splice(index,1);

            saveTasks();
            li.remove();



        });

        
        li.addEventListener("click", function () {
            task.completed=!task.completed;

            li.classList.toggle("completed");
            saveTasks();
            filterTasks(currentFilter);
        });


        
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");
        li.appendChild(editBtn);

        
        editBtn.addEventListener("click", function (event) {

            event.stopPropagation();

            let updatedTask = prompt("Enter updated task");

            if (updatedTask !== null && updatedTask.trim() !== "") {
                let index=tasks.findIndex(item=>item.id===task.id);
                tasks[index].text=updatedTask.trim();
                saveTasks();
                span.textContent = updatedTask.trim();
                
            }

        });

        
        taskList.appendChild(li);
}
let taskInput = document.querySelector("input");
let btn = document.querySelector("button");
let heading = document.querySelector("h1");
let taskList = document.querySelector("ul");

heading.textContent = "Student Expense Manager";
tasks.forEach(displayTask);
console.log("Tasks displayed");
btn.addEventListener("click", function () {

    let task = taskInput.value.trim();
    
    if (task === "") {
        console.log("Please enter a task");
    }

    else {
        tasks.push({
            text:task,
            completed:false,
            id:Date.now()
        });
        saveTasks();
        
        filterTasks(currentFilter);
        taskInput.value = "";
        
        
    }


});
