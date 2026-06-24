import Image from "next/image";
import Button from "@/components/ui/Button";
import { FaStar } from "react-icons/fa";

export default function ClassCard({ item }) {
  return (
    <div className="rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition">

      <div className="relative h-64">

        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />

      </div>

      <div className="p-6">

        <h2 className="text-2xl font-bold">
          {item.title}
        </h2>

        <p className="text-gray-500 mt-2">
          {item.trainer}
        </p>

        <div className="flex justify-between mt-5">

          <span>{item.duration}</span>

          <span>${item.price}</span>

        </div>

        <div className="flex justify-between mt-5">

          <span>
            {item.seats} Seats
          </span>

          <span className="flex items-center gap-2">

            <FaStar className="text-yellow-500"/>

            {item.rating}

          </span>

        </div>

        <Button className="w-full mt-6">

          View Details

        </Button>

      </div>

    </div>
  );
}