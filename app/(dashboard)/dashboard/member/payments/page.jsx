import PaymentCard from "@/components/payment/PaymentCard";

export default function PaymentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Payments
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        <PaymentCard
          title="Premium Membership"
          price={49}
        />

        <PaymentCard
          title="Fitness Training Class"
          price={20}
        />
      </div>
    </div>
  );
}