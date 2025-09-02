import { useState } from "react";
import { posts } from "../data/post";

const Comments: React.FC = () => {
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "John Smith",
      text: "Great article! Very helpful.",
      replies: [
        {
          id: 11,
          author: "Jane Doe",
          text: "Thanks John! Glad it helped.",
        },
      ],
    },
  ]);

  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          id: Date.now(),
          author: "Current User",
          text: newComment,
          replies: [],
        },
      ]);
      setNewComment("");
    }
  };
  return (
    <>
      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Comments</h2>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="border-b pb-4">
              <div className="flex items-start gap-2">
                <img
                  src="/profiles/profile04.jpg"
                  alt="User"
                  className="rounded-full w-6 h-6"
                />
                <div>
                  <p className="text-sm font-medium">{comment.author}</p>
                  <p className="text-sm text-gray-700">{comment.text}</p>
                  <div className="ml-6 mt-2 space-y-2">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="flex items-start gap-2">
                        <img
                          src="/profiles/profile02.jpg"
                          alt="Reply"
                          className="rounded-full w-5 h-5"
                        />
                        <div>
                          <p className="text-sm font-medium">{reply.author}</p>
                          <p className="text-sm text-gray-600">{reply.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows={3}
            className="w-full border rounded-md p-2 text-sm"
            placeholder="Add a comment..."
          />
          <button
            onClick={handleAddComment}
            className="mt-2 bg-black text-white px-4 py-1 rounded text-sm"
          >
            Post Comment
          </button>
        </div>
      </section>
    </>
  );
};

export default Comments;
