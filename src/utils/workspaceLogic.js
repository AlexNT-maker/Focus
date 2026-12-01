const idGenerator = generator()

export function toggleTask(tasks, id) {
    return tasks.map(task => 
        task.id === id? {...task, done: !task.done} : task 
    );
}

export function removeTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}

export function calculateBlocks(tasks) {
    return tasks.reduce((acc, task) => acc + task.completedBlocks, 0);
}

export function calculateMinutes(tasks) {
    return calculateBlocks(tasks) * 25 ;
}

export function calculateCompletedBlocks(tasks) {
    const total = tasks.reduce((acc, task) => acc + task.targetBlocks, 0);
    if(total === 0) return 0;
    return(Math.min(Math.round(calculateBlocks(tasks) / total * 100), 100));
}

export function addTasks(tasks, newTaskData) {
return [...tasks, {id: idGenerator.next().value, 
    ...newTaskData, 
    completedBlocks: 0,
    done: false,    
 }]
}

export function searchQuery(tasks, query) {
    return tasks.filter(task => task.title.trim().toLowerCase().includes(query.trim().toLowerCase()));
}

export function filterBar(tasks) {
    const weights = {
        high : 1,
        medium : 2,
        low : 3
    }
    return tasks.toSorted((a, b) => {
        const weightA = weights[a.priority.toLowerCase()];
        const weightB = weights[b.priority.toLowerCase()];
        return weightA - weightB;    
    })
}

export function searchTag(tasks, tag) {
    return tag === 'all' ? tasks: tasks.filter(task => task.tag === tag)
}

function* generator(start = 3) {
    while(true) {
        yield start +=1 ;
    }
}