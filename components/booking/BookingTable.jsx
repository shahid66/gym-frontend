"use client";

import DataTable from "@/components/table/DataTable";

const bookings = [
  {
    id: 1,
    className: "Fitness Training",
    trainer: "John",
    status: "Confirmed",
  },
  {
    id: 2,
    className: "Yoga Class",
    trainer: "Alex",
    status: "Pending",
  },
];

export default function BookingTable() {
  const columns = [
    {
      key: "className",
      label: "Class",
    },
    {
      key: "trainer",
      label: "Trainer",
    },
    {
      key: "status",
      label: "Status",
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={bookings}
    />
  );
}