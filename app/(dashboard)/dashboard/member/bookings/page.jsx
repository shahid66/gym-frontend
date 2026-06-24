import BookingTable from "@/components/booking/BookingTable";

export default function BookingsPage() {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        My Bookings
      </h1>

      <BookingTable />

    </div>
  );
}