"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";

const Navbar = () => {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-neutral-950 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="text-xl font-bold">
        <Link href="/">MySite</Link>
      </div>

      <div className="flex items-center gap-6">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>

        {session?.user ? (
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center gap-2 bg-neutral-800 px-3 py-1 rounded hover:bg-neutral-700"
            >
              <img
                src={session.user.image || "/user.png"}
                alt="profile"
                className="w-8 h-8 rounded-full"
              />
              <span>{session.user.name}</span>
            </button>

            {isOpen && (
              <ul className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-md z-50">
                <li>
                  <Link
                    href={`/${session.user.name}`}
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Your Page
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => {
                      signOut();
                      setIsOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Sign Out
                  </button>
                </li>
              </ul>
            )}
          </div>
        ) : (
          <button
            onClick={() => signIn("github")}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
