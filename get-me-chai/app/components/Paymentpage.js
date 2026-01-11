"use client";
import React, { useState } from 'react';
import Script from 'next/script';
import { initiate } from '@/actions/useractions';
import { useSession } from 'next-auth/react';

const Paymentpage = ({ username }) => {
  const [paymentform, setPaymentfrom] = useState({});
  const handleChange = (e) => {
    setPaymentfrom({ ...paymentform, [e.target.name]: e.target.value });
  };

  const pay = async (amount) => {
    if (typeof window === "undefined" || !window.Razorpay) {
      alert("Payment gateway not loaded yet. Please try again in a moment.");
      return;
    }
    let a = await initiate(amount, username, paymentform);
    let orderId = a.id;
    var options = {
      key: process.env.NEXT_PUBLIC_KEY_ID, // Use NEXT_PUBLIC_ for client env vars
      amount: amount,
      currency: "INR",
      name: "Get me a Chai",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderId,
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      prefill: {
        name: paymentform.name || "",
        email: "",
        contact: ""
      },
      notes: {
        address: "Razorpay Corporate Office"
      },
      theme: {
        color: "#3399cc"
      }
    };
    var rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className='relative '>
        <img className='object-cover w-full h-[200]' src="patreon_banner.gif" alt="" />
        <div className='absolute -bottom-16 border-white border right-[46%] rounded-full  flex items-center gap-4'>
          <img className='rounded-full' width={145} height={145} src="https://t4.ftcdn.net/jpg/02/89/12/75/360_F_289127598_CxHQBOnlSrukZkVIuf45UD1BcmBVOkdQ.jpg" alt="" />
        </div>
      </div>
      <div className='text-center mt-16 gap-2 text-slate-500'>
        <div>
          <h1 className='font-bold'>User Profile: @{username}</h1></div>
        <div>
          Creating Animated art for VIIT's
        </div>
        <div>
          9713 members 82 posts $15 450/release
        </div>
      </div>
      <div className="payment flex gap-3 my-12 mx-auto w-[80%] justify-center min-h-[300px]">
        <div className="supporters w-1/2 bg-slate-900 rounded-lg p-4">
          <h1 className="text-lg font-bold mb-2">Supporters</h1>
          <ul className="space-y-2 mx-4">
            {/* ...existing supporters... */}
          </ul>
        </div>
        <div className="makepayment w-1/2 bg-slate-900 rounded-lg p-4">
          <h1 className="text-lg font-bold mb-2">Make a Payment</h1>
          <form className="space-y-4" onSubmit={e => { e.preventDefault(); pay(paymentform.amount); }}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
              <input onChange={handleChange} value={paymentform.name || ''} type="text" id="name" name="name" className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2" placeholder="Your Name" />
              <label htmlFor="amount" className="block text-sm font-medium text-gray-300">Amount</label>
              <input onChange={handleChange} value={paymentform.amount || ''} type="number" id="amount" name="amount" className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2" placeholder="$10" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message (optional)</label>
              <textarea onChange={handleChange} value={paymentform.message || ''} id="message" name="message" rows="3" className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Donate</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Paymentpage;