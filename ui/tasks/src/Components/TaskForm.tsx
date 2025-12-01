import { useActionState } from "react";
import type { ICreateTask } from "../Types/Task";

const TaskForm = ({fetchTasks} : { 
    fetchTasks: () => Promise<void>; 
}) => {

const submitAction = async (prevState, formData) => {
    const task: ICreateTask = {
        title: formData.get('title') as string,
        isCompleted: formData.get('isCompleted') === 'on'
    };

    try {
        const response = await fetch(`${import.meta.env.VITE_BE_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error(await response.text())
        }
        await fetchTasks();
        return {
            data: 'success',
            error: null
        }
    } catch (error) {
        return {
            data: null,
            error: error?.message || 'An unknown error occurred'
        }
    }
  };

  const [state, formAction, isPending] = useActionState(submitAction, null);

    return (
        <div className="flex flex-col gap-2 justify-start">
            <h1 className="h1">Task Form</h1>

            <form action={formAction} className="justify-start">
                <input type="text" name="title" placeholder="Task Title" className="border p-2 rounded-sm" />
                <div className="flex gap-2">
                    <label htmlFor="completed">Is completed?</label>
                    <input type="checkbox" name="isCompleted" />
                </div>
                
                <button type='submit' className="bg-blue-500 text-white p-2 mt-2 rounded-sm disabled:opacity-50" disabled={isPending}>Add Task</button>
                { 
                    state?.error && 
                    (<p className="text-red-500">Error: {state.error}</p>) 
                }
            </form>
        </div>
        
    );
}

export default TaskForm;