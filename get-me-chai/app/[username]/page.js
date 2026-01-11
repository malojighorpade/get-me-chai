// app/[username]/page.js
import React from 'react';

const UserProfilePage = async ({ params }) => {
  const { username } = params;

  return (
    <>
      <div className="relative">
        <img
          className="object-cover w-full h-[200px]"
          src="/patreon_banner.gif"
          alt="cover"
        />
        <div className="absolute -bottom-16 border-white border right-[46%] rounded-full flex items-center gap-4">
          <img
            className="rounded-full"
            width={145}
            height={145}
            src="https://t4.ftcdn.net/jpg/02/89/12/75/360_F_289127598_CxHQBOnlSrukZkVIuf45UD1BcmBVOkdQ.jpg"
            alt="user"
          />
        </div>
      </div>

      <div className="text-center mt-16 gap-2 text-slate-500">
        <h1 className="font-bold">User Profile: {username}</h1>
        <p>Creating Animated art for VIIT's</p>
        <p>9713 members · 82 posts · $15 450/release</p>
      </div>

      <div className="payment flex gap-3 my-12 mx-auto w-[80%] justify-center min-h-[300px]">
        <div className="supporters w-1/2 bg-slate-900 rounded-lg p-4">
          <h1 className="text-lg font-bold mb-2">Supporters</h1>
          <ul className="space-y-2 mx-4">
            {Array(6).fill(0).map((_, i) => (
              <li key={i} className="flex items-center gap-2 my-2">
                <img className="w-6 h-5" src="/user.png" alt="user" />
                maloji donated $30 with message ""
              </li>
            ))}
          </ul>
        </div>

        <div className="makepayment w-1/2 bg-slate-900 rounded-lg p-4">
          <h1 className="text-lg font-bold mb-2">Make a Payment</h1>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"
                placeholder="Your Name"
              />
              <label htmlFor="amount" className="block mt-3 text-sm font-medium text-gray-300">
                Amount
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"
                placeholder="₹10"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                Message (optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows="3"
                className="mt-1 block w-full bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Donate
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default UserProfilePage;
