import CommentForm from "./CommentForm";

const comments = [
  {
    id: 1,
    user: "Shahid",
    text: "Very helpful post.",
  },
];

export default function CommentSection() {
  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-5">
        Comments
      </h2>

      {comments.map((comment) => (
        <div
          key={comment.id}
          className="border p-4 rounded-xl mb-4"
        >
          <h4 className="font-semibold">
            {comment.user}
          </h4>

          <p>{comment.text}</p>
        </div>
      ))}

      <CommentForm />

    </div>
  );
}