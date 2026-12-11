let a = 20; 
console.log(a);
let key = "zee"
switch (key) {
    case "a":
        alert("invalid")
    
        break;
 case "zee":
        alert("valid")
 break;
 case "zoo":
        alert("invalid")

      break;


    default: alert ("valid")
        break;
}


for (let index = 1; index <= 10; index++) {
    console.log(5*index);
    
}


function addtask() {
    const taskname = taskinput.value.trin();
    if (taskname === "") {
        alert("please enter a task!");
        return;
        
    }
    
    task.push(taskname);
    taskinput. value = "";
    displaytasks();
}

function displaytasks() {
    tasklist.innerHTML - "";

    task.torEach(function(task) {
        const li = document.createElement("li")
        li.textcontent - task;
        tasklist.appendchild(li);
    
    });
}














