document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const ifEmpty = document.querySelector('.if-empty');
    const todosContainer = document.querySelector('.to-do-container')
    const progressNumbers = document.getElementById('numbers')

    const toggleEmptyState = () => {
        ifEmpty.style.display = taskList.children.
        length === 0 ? 'block' : 'none';
        todosContainer.style.width = taskList.children.length > 0 ? '100%' :'50%';
    };

    const updateProgress = (checkCompletion = true) =>{
        const totalTasks = taskList.children.length;
        const completedTasks = taskList.querySelectorAll('.checkbox:checked').length;
        progressNumbers.textContent = `${completedTasks} / ${totalTasks}`;
    };

    const saveTaskToLocalStorage = () =>{
        const tasks = Array.from(taskList.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            completed: li.querySelector('.checkbox').checked
        }))
        localStorage.setItem('task', JSON.stringify(tasks));
    };
    
    const loadTaskFromLocalStorage = () =>{
        const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        savedTasks.forEach(({text, completed}) => addTask(text, completed, false));
        toggleEmptyState();
    };

    const addTask = (text, completed = false, checkCompletion = true) =>{
        const taskText = text || taskInput.value.trim();
        if(!taskText){
            return;
    }

        const li = document.createElement('li');
        li.innerHTML =`
        <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''} />
        <span>${taskText}</span>
        <div class="task-button">
            <button class="delete-btn">X</button>
        </div>
        `;

        const checkbox = li.querySelector('.checkbox');
        if (completed){
            li.classList.add('completed');
        }

        checkbox.addEventListener('change', () =>{
            const isChecked = checkbox.checked;
            li.classList.toggle('completed', isChecked);
            saveTaskToLocalStorage();
            updateProgress();
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            toggleEmptyState();
            saveTaskToLocalStorage();
            updateProgress();
    });
        taskList.appendChild(li);
        taskInput.value='';
        toggleEmptyState();
        saveTaskToLocalStorage();
        updateProgress(checkCompletion);
    };

    addTaskBtn.addEventListener('click', () => addTask());
    taskInput.addEventListener('keypress', (e) =>{
        if(e.key === 'Enter'){
        e.preventDefault();
            addTask();
        }
    })
    loadTaskFromLocalStorage();
});