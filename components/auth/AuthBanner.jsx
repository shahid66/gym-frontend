import Image from "next/image";

export default function AuthBanner() {
  return (
    <div className="relative h-screen">

      <Image
        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600"
        alt="Fitness"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute inset-0 flex items-center justify-center px-10">

        <div className="text-white max-w-lg">

          <h1 className="text-5xl font-bold leading-tight">
            Welcome Back To FitNova
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Continue your fitness journey with professional trainers,
            personalized workouts, and a supportive community.
          </p>

        </div>

      </div>

    </div>
  );
}