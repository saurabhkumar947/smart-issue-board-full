"use client";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export default function Dashboard(){
  const [issues,setIssues]=useState([]);

  useEffect(()=>{
    const q=query(collection(db,"issues"),orderBy("createdAt","desc"));
    return onSnapshot(q,(snap)=>{
      setIssues(snap.docs.map(d=>({ id:d.id,...d.data() })));
    });
  },[]);

  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button onClick={()=>signOut(auth)} className="bg-red-500 text-white px-4 py-1">Logout</button>
      </div>

      <Link href="/issue/create" className="mt-4 inline-block bg-blue-700 text-white p-2">Create Issue</Link>

      <div className="mt-6 space-y-3">
        {issues.map(i=>(
          <div key={i.id} className="p-4 bg-white shadow rounded">
            <h3 className="font-bold">{i.title}</h3>
            <p>{i.description}</p>
            <p>Status: {i.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}