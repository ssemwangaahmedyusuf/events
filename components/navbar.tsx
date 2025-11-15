import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <div>
      <header>
        <nav>
          <Link href="/" className="logo">
            <Image src="/bet.jpeg" alt="Logo" width={50} height={50} />
            <p>Beckhams</p>
          </Link>
          <ul>
            <Link href="/">Home</Link>
            <Link href="/">Events</Link>
            <Link href="/">Create</Link>
          </ul>
        </nav>
      </header>
    </div>
  );
}
