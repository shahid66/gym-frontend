"use client";

import toast from "react-hot-toast";

import Button from "@/components/ui/Button";

export default function BookingButton({
  classId,
}) {
  const handleBooking = async () => {
    try {
      console.log(classId);

      // API Call Later

      toast.success(
        "Class booked successfully"
      );
    } catch {
      toast.error("Booking failed");
    }
  };

  return (
    <Button
      onClick={handleBooking}
    >
      Book Now
    </Button>
  );
}