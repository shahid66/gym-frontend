export default function TableSearch({
  value,
  onChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="border rounded-xl px-4 py-2 w-full md:w-72"
    />
  );
}