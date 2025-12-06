import { useState } from 'react'
import Addtask from './components/Addtask'
import Displaytask from './components/Displaytask'
import Login from './components/Login'
import { supabase } from './supabase-client'
import { useEffect } from 'react'


function App() {
  const [session, setSession] = useState(null);

  const fetchSession = async () => {
    const currentSession = await supabase.auth.getSession();
    console.log("Current session:", currentSession);
    setSession(currentSession.data.session);
  }

  useEffect(() => {
    fetchSession();
  }, []); 

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log("Error signing out:", error.message);
      return;
    }
    setSession(null);
  }

  return (
    <div className='bg-gray-900 min-h-screen text-white p-4'>
      {/* Header */}
      <div className='text-center'>
        <h1 className='text-3xl font-bold mb-4 text-white'>Task Manager</h1>
      </div>

      {session ? (
      <div>
        <div className='items-center justify-between flex'>
          <div>
            <h1>sign in as:</h1>
            <h1 className="text-lg font-semibold">{session.user.email}</h1>
          </div>
          <button className="btn btn-error btn-sm" onClick={signOut}>Sign Out</button> 
        </div>
        
        <div className='mt-6'>
          <Addtask />
        </div>
        
        <div className="divider divider-primary"></div>
        <div className='mt-6'>
          <Displaytask />
        </div>
      </div>
      
      ) : (
      <div>
        <Login />
      </div>
      )}
      
    </div>
  )
}

export default App
