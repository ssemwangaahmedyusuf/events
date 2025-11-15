"use client";
import React from "react";

export default function ExploreBtn() {
  return (
    <div>
      <button
        type="button"
        id="explore-btn "
        className="mt-7 mx-auto"
        onClick={() => console.log("clicked")}
      >
        Explore
      </button>
    </div>
  );
}
