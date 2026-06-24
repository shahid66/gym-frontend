import Button from "@/components/ui/Button";

export default function EnrollCard() {
  return (
    <div className="bg-blue-600 rounded-3xl p-8 text-white sticky top-24">

      <h2 className="text-4xl font-bold">

        $30

      </h2>

      <p className="mt-3">

        Per Month

      </p>

      <Button
        className="w-full mt-8 bg-white text-blue-600 hover:bg-gray-100"
      >
        Enroll Now
      </Button>

      <div className="mt-8 space-y-3">

        <p>✔ 18 Seats Left</p>

        <p>✔ Lifetime Support</p>

        <p>✔ Certificate</p>

      </div>

    </div>
  );
}