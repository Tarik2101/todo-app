function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;
    
    if (taskText === "") {
        return;
    }

    let ul = document.getElementById("taskList");
    let li = document.createElement("li");
    
    let textSpan = document.createElement("span");
    textSpan.textContent = taskText + " ";
    li.appendChild(textSpan);
    
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "[X]";
    deleteBtn.style.backgroundColor = "#ff4d4d";
    deleteBtn.style.marginLeft = "10px";
    
    deleteBtn.onclick = function() {
        ul.removeChild(li);
    };
    
    li.appendChild(deleteBtn);
    ul.appendChild(li);
    
    input.value = ""; 
}