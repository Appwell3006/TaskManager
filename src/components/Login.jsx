import React, { useState } from 'react'
import { supabase } from '../supabase-client'


function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [Email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSignUp) {
        const {error: signUpError} = await supabase.auth.signUp({
            email: Email,
            password: password,
        });
        if (signUpError) {
            console.log("Error signing up:", signUpError.message);
            return;
        }
    } else {
        const {error: signInError} = await supabase.auth.signInWithPassword({
            email: Email,
            password: password,
        });
        if (signInError) {
            console.log("Error signing in:", signInError.message);
            return;
        }
    }

    setEmail('');
    setPassword('');
    window.location.reload();

    }


  return (
    <div className='flex flex-col gap-4 justify-center items-center mt-8 '>
        <h2 className='mb-2 text-center text-3xl font-bold '>{isSignUp ? "Sign Up" : "Sign In"}</h2>

        <div className='flex flex-col gap-2 justify-center items-center mb-4 w-full text-black dark:text-white'>
            <input value={Email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder="Username or Email" className="input input-neutral" />

            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="input input-neutral" />
        </div>
        
        <div className='flex flex-col gap-2 font-bold'>
            <button className="btn btn-natural" onClick={handleSubmit}>
            {isSignUp ? "Sign Up" : "Sign In"}
            </button>

            <button className="btn btn-warning" onClick={() => setIsSignUp(!isSignUp)}>
            {isSignUp ? "Switch to Sign In" : "Switch to Sign Up"}
            </button>
        </div>


    </div>
  )
}

export default Login