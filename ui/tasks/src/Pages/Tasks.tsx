import { useCallback, useEffect, useState } from "react";
import TaskForm from "../Components/TaskForm";
import TaskGrid from "../Components/TaskGrid";
import type { ITask } from "../Types/Task";


const Tasks = () => {

    const [tasks, setTasks] = useState<ITask[]>([]);
    const fetchTasks = useCallback(async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_BE_BASE_URL}/tasks`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const tasks = await response.json();
            setTasks(tasks);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    return (
        <div className="flex">
            <div className="w-1/4">
                <TaskForm fetchTasks={fetchTasks} />
            </div>
            <div className="w-3/4">
                <TaskGrid tasks={tasks} fetchTasks={fetchTasks} />
            </div>
        </div>
    );
}

export default Tasks;