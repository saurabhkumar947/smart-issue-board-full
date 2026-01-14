"use client";
import { db, auth } from "../../../firebase";
import { addDoc, collection, serverTimestamp, getDocs } from "firebase/firestore";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateIssue(){
  const router=useRouter();
  const [title,setTitle]=useState("");
  const [description,setDescription]=useState("");

  const create=async()=>{
    await addDoc(collection(db,"issues"),{
      title,
      description,
      priority:"Low",
      status:"Open",
      assignedTo:auth.currentUser.email,
      createdBy:auth.currentUser.email,
      createdAt:serverTimestamp()
    });
    router.push("/dashboard");
  };

  return (
    <div className="max-w-md mx-auto mt-10 space-y-3">
      <h2 className="text-xl font-bold">Create Issue</h2>
      <input className="border p-2 w-full" placeholder="Title" onChange={e=>setTitle(e.target.value)}/>
      <textarea className="border p-2 w-full" placeholder="Description" onChange={e=>setDescription(e.target.value)}></textarea>
      <button onClick={create} className="bg-blue-700 text-white p-2 w-full">Create</button>
    </div>
  );
}