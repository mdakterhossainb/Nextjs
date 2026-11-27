import Link from "next/link";
import React from "react";
import "../components/Counter.css";
const Navbar = () => {
  return (
    <div className="text-center bg-green-950  navbar flex justify-center items-center text-white">
      <Link href="/" className="bg-indigo-700 px-5 py-2 border-r">
        Home
      </Link>
      <Link href="/about" className="bg-indigo-700 px-5 py-2 border-r">
        About
      </Link>
      <Link href="/contact" className="bg-indigo-700 px-5 py-2 border-r">
        Contact
      </Link>
      <Link href="/blog" className="bg-indigo-700 px-5 py-2 border-r">
        Blog
      </Link>
      <Link href="/test" className="bg-indigo-700 px-5 py-2 border-r">
        Test
      </Link>
    </div>
  );
};

export default Navbar;
