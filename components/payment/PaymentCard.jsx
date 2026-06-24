"use client";

import Button from "@/components/ui/Button";
import toast from "react-hot-toast";

export default function PaymentCard({
  title,
  price,
}) {
  const handlePay = async () => {
    toast.success(
      "Stripe Payment Integration Coming Next"
    );
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow">

      <h2 className="text-xl font-bold">
        {title}
      </h2>

      <p className="text-4xl font-bold mt-4">
        ${price}
      </p>

      <Button
        className="w-full mt-6"
        onClick={handlePay}
      >
        Pay Now
      </Button>

    </div>
  );
}