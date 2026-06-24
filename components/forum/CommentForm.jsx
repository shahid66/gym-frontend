"use client";

import { useState } from "react";

export default function CommentForm() {
  const [comment, setComment] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(comment);

    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6"
    >
      <textarea
        rows={4}
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
        className="w-full border rounded-xl p-3"
      />

      <button
        type="submit"
        className="mt-3 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Comment
      </button>

    </form>
  );
}