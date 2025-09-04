


// to get all tasks
export async function getTasks(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const tasks = await response.json();
        return tasks;
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

// to remove a task
export async function removeTask(url, taskId) {
    try {
        const response = await fetch(`${url}/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error removing task:', error);
    }
}


// to check a task
export async function checkTask(url, taskId) {
    try {
        const response = await fetch(`${url}/check/${taskId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error checking task:', error);
        return { ok: 'error' };
    }
}


// to uncheck a task
export async function uncheckTask(url, taskId) {
    try {
        const response = await fetch(`${url}/uncheck/${taskId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return await response.json();
    } catch (error) {
        console.error('Error unchecking task:', error);
        return { ok: 'error' };
    }
}

// to create a task
export async function createTask(url, task) {
  try {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: task })
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    return response.ok
  } catch (error) {
    console.error(error.message);
  }
}


