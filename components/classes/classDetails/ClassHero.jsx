import Image from "next/image";

export default function ClassHero() {
  return (
    <section className="relative h-[500px]">

      <Image
        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600"
        alt="class"
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute bottom-20 left-0 right-0">

        <div className="max-w-7xl mx-auto px-6 text-white">

          <span className="bg-blue-600 px-4 py-2 rounded-full">

            Strength Training

          </span>

          <h1 className="text-6xl font-bold mt-6">

            Build Muscle Like A Pro

          </h1>

          <p className="mt-5 text-xl max-w-2xl">

            Learn professional weight lifting,
            nutrition and recovery techniques.

          </p>

        </div>

      </div>

    </section>
  );
}