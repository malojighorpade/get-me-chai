"use client";

import React from 'react'
import { useRouter } from 'next/navigation';
import { useSession, signIn, signOut } from "next-auth/react";

const Dashboard = () => {
    const { data: session } = useSession();

    if (!session) {
        const router = useRouter()
        router.push('/login');
        return null;
    }

    return (
<div className="max-w-xl mx-auto bg-slate-900 p-6 rounded-lg shadow-md text-white">
  <h1 className="text-2xl font-bold mb-6 text-center">Welcome to your Dashboard</h1>
  <ul className="space-y-4">
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Name</label>
      <input type="text" placeholder="Enter your name" className="p-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Email</label>
      <input type="email" placeholder="Enter your email" className="p-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Username</label>
      <input type="text" placeholder="Enter your username" className="p-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Profile Picture</label>
      <input type="file" className="p-2 bg-slate-800 border border-slate-700 rounded" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Cover Picture</label>
      <input type="file" className="p-2 bg-slate-800 border border-slate-700 rounded" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Razorpay ID</label>
      <input type="text" placeholder="Enter your Razorpay ID" className="p-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </li>
    <li className="flex flex-col">
      <label className="mb-1 text-sm font-medium">Razorpay Secret</label>
      <input type="text" placeholder="Enter your Razorpay Secret" className="p-2 rounded bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </li>
  </ul>

  <div className="flex justify-center mt-6">
    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-400">
      Save
    </button>
  </div>
</div>



    )
}

export default Dashboard
