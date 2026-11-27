import React from "react";
import Link from "next/link";
const layout = ({ children }) => {
  return (
    <div>
      <nav>
        <ul className="flex gap-4">
          this is about / layout page
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/about/mission">Mission</Link>
          </li>
          <li>
            <Link href="/about/vision">Vision</Link>
          </li>
        </ul>
      </nav>

      {children}
    </div>
  );
};

export default layout;
