"use client";

export default function SortBar({
  sort,
  setSort,
}) {
  return (
    <div className="flex justify-between items-center">

      <h2 className="text-3xl font-bold">
        Available Classes
      </h2>

      <select
        value={sort}
        onChange={(e) =>
          setSort(e.target.value)
        }
        className="border rounded-xl px-5 py-3"
      >
        <option value="">Default</option>
        <option value="rating">
          Highest Rating
        </option>

        <option value="price-low">
          Price Low
        </option>

        <option value="price-high">
          Price High
        </option>

      </select>

    </div>
  );
}