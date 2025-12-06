import React from 'react'
import { useState, useEffect } from 'react'
import { supabase } from '../supabase-client'

function Addtask() {
 
    //dito mag seset ka ng usesate para mga inputs
    const [newTask, setNewTask] = useState({
        title: "",
        description: ""
    });

    //dito yung function para mag handle ng submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        // simple validation (optional)
        if (!newTask.title.trim()) {
            console.log("Title is required");
            return;
        }
    
        //eto gumawa ng bagong declaration para sa newTask kase meron ng setTask
        const taskToInsert = { title: newTask.title, description: newTask.description };

        //connection ito ng supabase para mag insert ng data sa table na 'task'
        const { data, error } = await supabase
            .from('task')
            .insert([taskToInsert])
            .select()
            .single();

        //check lang ng error kung may error sa pag insert
        if (error) {
            console.log("Error inserting task:", error);
            return;
        }

        //message kapag successful ang pag insert
        console.log("Task added successfully", data);

        //clear the form after submission
        setNewTask({ title: "", description: "" });

        // Reload the page after successful submission
        window.location.reload();
        
    }
    

    


  return (
    <div className='flex flex-col gap-4 justify-center items-center '>
        <div className='text-lg font-bold'>
            Addtask
        </div>

        <form action="" className='flex flex-col gap-4' onSubmit={handleSubmit}>
            <div>
                <input type="text" placeholder="Task Title" className="input text-black w-100" value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} />
            </div>

            <div>
                <textarea className="textarea w-100  text-black" placeholder="Description" value={newTask.description} onChange={(e) => setNewTask({...newTask, description: e.target.value})}></textarea>
            </div>
            <button className="btn btn-primary" >Submit</button>
        </form>
        
        
        
    </div>
  )
}

export default Addtask