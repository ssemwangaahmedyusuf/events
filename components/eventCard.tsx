import Image from "next/image";
import Link from "next/link";
import React from "react";
interface props {
  title: string;
  image: string;
}

export default function EventCard({ title, image }: props) {
  return (
    <div>
      <Link href={`/events`} id="event-card"></Link>
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      <p className="title">{title}</p>
    </div>
  );
}
