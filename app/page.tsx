import EventCard from "@/components/eventCard";
import ExploreBtn from "@/components/exploreBtn";
import React from "react";

export default function Page() {
  const events = [
    { image: "/event1.png", title: "Event 1" },
    { image: "/event2.png", title: "Event 2" },
  ];
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br />
        Events You Cant Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and conferences, All in one place
      </p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
