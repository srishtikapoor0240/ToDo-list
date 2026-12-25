const inputBox= document.getElementById('input-box');
const listContainer= document.getElementById('list-container');
function addtask(){
    if (inputBox.value === ''){
        alert('Please enter a task');
    }
    else {
        addTaskItem(inputBox.value);
    }
    inputBox.value='';
    saveData();
}

function addTaskItem(text, checked = false) {
    const li = document.createElement('li');
    li.appendChild(document.createTextNode(text));
    if (checked) {
        li.classList.add('checked');
    }

    const removeButton = document.createElement('span');
    removeButton.textContent = '\u00d7';
    li.appendChild(removeButton);
    listContainer.appendChild(li);
}

listContainer.addEventListener('click',function(e){
    if(e.target.tagName==='LI'){
        e.target.classList.toggle('checked');
        saveData();
    }
    else if(e.target.tagName==='SPAN'){
        e.target.parentElement.remove();
        saveData();    
    }
}, false);

function saveData(){
    const tasks = Array.from(listContainer.children, (li) => ({
        text: li.firstChild.textContent,
        checked: li.classList.contains('checked')
    }));
    localStorage.setItem('data', JSON.stringify(tasks));
}

function showTask(){
    const savedData = localStorage.getItem('data');
    if (!savedData) {
        return;
    }

    let tasks;
    try {
        tasks = JSON.parse(savedData);
    } catch {
        tasks = null;
    }

    if (!Array.isArray(tasks)) {
        const legacyMarkup = document.createElement('template');
        legacyMarkup.innerHTML = savedData;
        tasks = Array.from(legacyMarkup.content.querySelectorAll('li'), (li) => {
            li.querySelector('span')?.remove();
            return {
                text: li.textContent,
                checked: li.classList.contains('checked')
            };
        });
    }

    for (const task of tasks) {
        if (typeof task?.text === 'string' && typeof task.checked === 'boolean') {
            addTaskItem(task.text, task.checked);
        }
    }
    saveData();
}
showTask();