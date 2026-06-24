import Link from "next/link";

export default function ForumCard({
  post,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">

      <h2 className="text-2xl font-bold">
        {post.title}
      </h2>

      <p className="mt-3 text-gray-600">
        {post.content.slice(0, 100)}...
      </p>

      <div className="flex justify-between items-center mt-5">

        <span>
          👍 {post.votes}
        </span>

        <Link
          href={`/forum/${post.id}`}
          className="text-blue-600"
        >
          Read More
        </Link>

      </div>

    </div>
  );
}