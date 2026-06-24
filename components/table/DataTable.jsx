"use client";

import { useMemo, useState } from "react";

import TableSearch from "./TableSearch";
import TablePagination from "./TablePagination";
import TableActions from "./TableActions";

export default function DataTable({
  columns,
  data,
  actions,
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
 // Debugging line to check the data prop
  const limit = 5;

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

  const totalPages = Math.ceil(
    filteredData.length / limit
  );

  const paginatedData = filteredData.slice(
    (page - 1) * limit,
    page * limit
  );

  return (
    <>
      <div className="mb-4">
        <TableSearch
          value={search}
          onChange={setSearch}
        />
      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              {columns.map((column) => (
                <th
                  key={column.key}
                  className="text-left py-3"
                >
                  {column.label}
                </th>
              ))}

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {paginatedData.map((row) => (
              <tr
                key={row._id}
                className="border-b"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="py-3"
                  >
                    {row[column.key]}
                  </td>
                ))}

<td>
  {actions
    ? actions(row)
    : null}
</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <TablePagination
        page={page}
        totalPages={totalPages || 1}
        setPage={setPage}
      />
    </>
  );
}