"use client";

export default function FilterSidebar({
  category,
  setCategory,
  difficulty,
  setDifficulty,
}) {
  return (
    <aside className="bg-white rounded-3xl shadow-lg p-6 sticky top-24">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Filters</h2>

        <button
          onClick={() => {
            setCategory("");
            setDifficulty("");
          }}
          className="text-sm text-blue-600 hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Category */}

      <div className="mb-8">

        <h3 className="font-semibold mb-3">
          Category
        </h3>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="w-full border rounded-xl p-3"
        >
          <option value="">All</option>
          <option value="Yoga">Yoga</option>
          <option value="Cardio">Cardio</option>
          <option value="Weight">Weight</option>
        </select>

      </div>

      {/* Difficulty */}

      <div>

        <h3 className="font-semibold mb-3">
          Difficulty
        </h3>

        <select
          value={difficulty}
          onChange={(e) =>
            setDifficulty(e.target.value)
          }
          className="w-full border rounded-xl p-3"
        >
          <option value="">All</option>
          <option value="Beginner">
            Beginner
          </option>

          <option value="Intermediate">
            Intermediate
          </option>

          <option value="Advanced">
            Advanced
          </option>

        </select>

      </div>

    </aside>
  );
}