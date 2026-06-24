export default function ScheduleCard() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6">

      <h2 className="text-2xl font-bold">

        Schedule

      </h2>

      <div className="space-y-4 mt-6">

        <div className="flex justify-between">

          <span>Monday</span>

          <span>7:00 PM</span>

        </div>

        <div className="flex justify-between">

          <span>Wednesday</span>

          <span>7:00 PM</span>

        </div>

        <div className="flex justify-between">

          <span>Friday</span>

          <span>7:00 PM</span>

        </div>

      </div>

    </div>
  );
}