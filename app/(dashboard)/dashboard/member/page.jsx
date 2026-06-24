import StatsCard from "@/components/dashboard/StatsCard";


export default function MemberDashboard() {
  
  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Member Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatsCard
          title="Booked Classes"
          value="12"
        />

        <StatsCard
          title="Completed"
          value="8"
        />

        <StatsCard
          title="Pending"
          value="4"
        />

        <StatsCard
          title="Payments"
          value="$120"
        />

      </div>

    </div>
  );
}