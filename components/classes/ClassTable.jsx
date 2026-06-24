"use client";

import DataTable from "@/components/table/DataTable";
import { useEffect, useState } from "react";
import { getClasses,deleteClass } from "@/services/class.service";
import TableActions from "../table/TableActions";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";




export default function ClassTable() {
  const router = useRouter();
  const {
  data: session,
} = useSession();
 const [classes, setClasses] =
  useState([]);

const [loading, setLoading] =
  useState(true);

  const fetchClasses =
  async () => {
    try {

      const res =
        await getClasses();

      setClasses(
        res.data.data
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };
  useEffect(() => {
  fetchClasses();
}, []);


 const columns = [
  {
    key: "className",
    label: "Class Name",
  },
  {
    key: "trainerName",
    label: "Trainer",
  },
  {
    key: "category",
    label: "Category",
  },
  {
    key: "difficultyLevel",
    label: "Level",
  },
  {
    key: "price",
    label: "Price",
  },
];

  if (loading) {
  return (
    <p>
      Loading...
    </p>
  );
}
const handleDelete = async (
  id
) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this class?"
    );

  if (!confirmDelete) {
    return;
  }

  try {

    await deleteClass(id);

    toast.success(
      "Class deleted successfully"
    );

    fetchClasses();

  } catch (error) {

    console.log(error);

    toast.error(
      "Failed to delete class"
    );

  }
};

const actions = (row) => (
  <TableActions
    onEdit={() =>
      router.push(
        `/dashboard/${session?.user?.role}/classes/edit/${row._id}`
      )
    }
    onDelete={
      session?.user?.role === "admin"
        ? () =>
            handleDelete(
              row._id
            )
        : undefined
    }
  />
);
  return (
    <DataTable
      columns={columns}
  data={classes}
  actions={actions}
    />
  );
}