import DataTable from "@/components/table/DataTable";

const payments = [
  {
    id: 1,
    transactionId: "TXN123",
    amount: 49,
    status: "Paid",
  },
  {
    id: 2,
    transactionId: "TXN124",
    amount: 20,
    status: "Paid",
  },
];

export default function PaymentHistoryTable() {
  const columns = [
    {
      key: "transactionId",
      label: "Transaction",
    },
    {
      key: "amount",
      label: "Amount",
    },
    {
      key: "status",
      label: "Status",
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={payments}
    />
  );
}