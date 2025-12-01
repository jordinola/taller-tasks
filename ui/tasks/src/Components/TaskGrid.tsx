import type { ITask } from "../Types/Task";

const TaskGrid = ({ tasks, fetchTasks }: { 
    tasks: ITask[],
    fetchTasks: () => Promise<void>; 
}) => {

    const onCompleteChange = async (e: React.ChangeEvent<HTMLInputElement>, taskId: string) => {
        e.preventDefault();
        console.log(`Task ID: ${taskId}, New isCompleted: ${e.target.checked}`);
        try {
            const response = await fetch(`${import.meta.env.VITE_BE_BASE_URL}/tasks/${taskId}/complete`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({isCompleted: e.target.checked})
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            await fetchTasks()

        } catch (error) {
            console.error('Failed to update task completion status:', error);
        }
    }

    return (
        <div className="flex flex-col justify-centerp-6 gap-2">
            <h1>Task Grid</h1>
            <table className="border-collapse">
                <thead>
                    <tr>
                        <th className="border">Title</th>
                        <th className="border">Is Completed?</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks?.map((task) => {
                        return (
                            <tr key={task.id}>
                                <td className="border">{task.title}</td>
                                <td className="border"><input type="checkbox" checked={task.isCompleted} onChange={(e) => onCompleteChange(e, task.id)}></input></td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default TaskGrid;