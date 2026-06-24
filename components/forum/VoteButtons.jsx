"use client";

import { ThumbsUp, ThumbsDown } from "lucide-react";

export default function VoteButtons() {
  return (
    <div className="flex gap-4 mt-8">

      <button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg">
        <ThumbsUp size={18} />
        Upvote
      </button>

      <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg">
        <ThumbsDown size={18} />
        Downvote
      </button>

    </div>
  );
}