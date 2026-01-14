"use client";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const router=useRouter();

  const signup=async()=>{
    await createUserWithEmailAndPassword(auth,email,password);
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto mt-10 space-y-3">
      <h2 className="text-xl font-bold">Create Account</h2>
      <input className="border p-2 w-full" placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
      <input className="border p-2 w-full" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
      <button onClick={signup} className="bg-green-600 text-white p-2 w-full">Sign Up</button>
    </div>
  );
}