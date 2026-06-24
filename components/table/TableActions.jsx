"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";

export default function TableActions({
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="flex items-center gap-2">

      <button
        onClick={onView}
        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
      >
        <Eye size={18} />
      </button>

      <button
        onClick={onEdit}
        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
      >
        <Pencil size={18} />
      </button>

      <button
        onClick={onDelete}
        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}