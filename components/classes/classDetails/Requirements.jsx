export default function Requirements() {
  const items = [
    "Sports Shoes",
    "Water Bottle",
    "Gym Gloves",
    "Positive Mindset",
  ];

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8">

      <h2 className="text-3xl font-bold">

        Requirements

      </h2>

      <ul className="mt-6 space-y-3">

        {items.map((item) => (
          <li key={item}>
            ✅ {item}
          </li>
        ))}

      </ul>

    </div>
  );
}