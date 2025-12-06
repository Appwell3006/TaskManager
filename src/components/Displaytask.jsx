import React, { useState, useEffect } from 'react'
import { supabase } from '../supabase-client'

function Displaytask() {
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editingTitle, setEditingTitle] = useState("");
    const [editingDescription, setEditingDescription] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        const { data, error } = await supabase
                    .from('task')
                    .select("*")
                    .order("created_at", { ascending: true });

        if (error) {
            console.log("Error reading tasks:", error);
            return;
        }
        setTasks(data);
    }
    
    const deleteTask = async (id) => {
        const { data, error } = await supabase
            .from('task')
            .delete()
            .eq('id', id);

        if (error) {
            console.log("Error deleting task:", error);
            return;
        }
        await fetchTasks();
    }

    const saveEdits = async () => {
        if (!editingId) return;

        const { data, error } = await supabase
            .from('task')
            .update({ title: editingTitle, description: editingDescription })
            .eq('id', editingId)
            .select()
            .single();

        if (error) {
            console.log("Error updating task:", error);
            return;
        }
        console.log("Task updated successfully:", data, editingId);
        setIsModalOpen(false);
        setEditingId(null);
        await fetchTasks();
    }

    const openEditModal = (task) => {
        setEditingId(task.id);
        setEditingTitle(task.title ?? "");
        setEditingDescription(task.description ?? "");
        setIsModalOpen(true);
    }

  return (
    <div className='flex flex-col justify-center items-center '>
        {tasks.map((task) => (
        <div key={task.id} className='flex gap-4 flex-col justify-center items-center mt-4 border p-4 w-150 text-center h-40'>
            
            <div className='flex flex-col gap-2.5'>
                <div className='text-xl font-bold uppercase'>
                    {task.title}
                </div>
                <div>
                    {task.description}
                </div>
            </div>
            
            <div className='flex flex-row gap-2.5'>
                <button className="btn btn-primary" onClick={() => openEditModal(task)}>Edit</button>

                <button className="btn btn-error" onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
        </div>
        ))}

        {isModalOpen && (
				<dialog open className="modal">
					<div className="modal-box gap-4 flex flex-col items-center justify-center" >
						<input
							type="text"
							placeholder="Edit title"
							className='border-2 p-2'
							value={editingTitle}
							onChange={(e) => setEditingTitle(e.target.value)}
						/>

						<textarea
							className="textarea w-100 text-white border-2 p-2"
							placeholder="Edit description"
							value={editingDescription}
							onChange={(e) => setEditingDescription(e.target.value)}
						></textarea>

						<div className="flex gap-2">
							<button className="btn btn-primary mt-4" onClick={saveEdits}>Save changes</button>
							<button className="btn mt-4" onClick={() => setIsModalOpen(false)}>Close</button>
						</div>
					</div>
				</dialog>
			)}
    </div>
  )
}

export default Displaytask