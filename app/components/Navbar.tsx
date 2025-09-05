"use client";

import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";

const Navbar: React.FC = () => {


  return (
    <nav className="mx-auto mt-4 mb-6 max-w-5xl rounded-xl bg-gradient-to-r from-blue-700 via-blue-500 to-blue-700 shadow-lg px-8 py-4 flex items-center justify-between">
      
      <Link href="/">
        <span className="text-3xl font-extrabold text-white tracking-wide cursor-pointer drop-shadow-lg transition hover:scale-105">
          OneReach
        </span>
      </Link>


      <div className="flex items-center space-x-8">
        <Link href="/" className="text-white font-semibold transition hover:text-yellow-300 hover:scale-105">
          Home
        </Link>
        <Link href="/chat-with-ai" className="text-white font-semibold transition hover:text-yellow-300 hover:scale-105">
          ChatWithAI
        </Link>
        <Link href="/faq" className="text-white font-semibold transition hover:text-yellow-300 hover:scale-105">
          FAQ
        </Link>
        <button className="ml-4 p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-40 transition">
          <Search className="w-5 h-5 text-white" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
