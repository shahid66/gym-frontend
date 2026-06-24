"use client";

import {
  BsGrid,
  BsList,
} from "react-icons/bs";

export default function ViewToggle({
  view,
  setView,
}) {
  return (
    <div className="flex gap-3">

      <button
        onClick={() => setView("grid")}
      >
        <BsGrid size={22} />
      </button>

      <button
        onClick={() => setView("list")}
      >
        <BsList size={22} />
      </button>

    </div>
  );
}