"use client";

import { FiSearch } from "react-icons/fi";

export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <div className="relative">

      <FiSearch
        className="absolute left-5 top-4"
      />

      <input
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder="Search classes..."
        className="w-full rounded-xl border py-4 pl-14 pr-5"
      />

    </div>
  );
}