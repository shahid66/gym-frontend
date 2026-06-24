import Image from "next/image";

export default function TrainerCard() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 text-center">

      <Image
        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500"
        alt="trainer"
        width={120}
        height={120}
        className="rounded-full mx-auto"
      />

      <h2 className="text-2xl font-bold mt-5">
        John Carter
      </h2>

      <p className="text-blue-600">

        Certified Trainer

      </p>

    </div>
  );
}