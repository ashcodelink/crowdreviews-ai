// src/pages/PostDetail.tsx
import { useParams } from "react-router-dom";
import { posts } from "../data/post";
import { useState } from "react";
import { VscThumbsup, VscThumbsdown } from "react-icons/vsc";
import { FaRegComments } from "react-icons/fa6";
import { LuShare2 } from "react-icons/lu";
import Comments from "./Comments";

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === id);

  const [likes, setLikes] = useState(12);
  const [dislikes, setDislikes] = useState(2);

  const blog = {
    id,
    title: "Why TypeScript is the Future",
    content: `TypeScript offers type safety and helps catch bugs early. It adds optional static typing to JavaScript, improving developer productivity and code maintainability.\n\n### Benefits\n- Strong typing\n- Better tooling\n- Easier refactoring\n\n### Use Cases\nUse TypeScript in large-scale projects, React apps, and when multiple developers are involved.`,
    author: "Jane Doe",
    date: "Jul 8, 2025",
    image: "/blog-image.jpg",
    tags: ["typescript", "javascript"],
  };

  if (!post) return <div>Post not found.</div>;

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-white">
      {/* Sidebar with actions */}
      <div className="lg:w-16 fixed top-40 left-4 hidden lg:flex flex-col items-center gap-4">
        <button
          onClick={() => setLikes(likes + 1)}
          className="border rounded-full p-2"
        >
          <VscThumbsup />
        </button>
        <span>{likes}</span>
        <button
          onClick={() => setDislikes(dislikes + 1)}
          className="border rounded-full p-2"
        >
          <VscThumbsdown />
        </button>
        <span>{dislikes}</span>
        <button
          onClick={() => setDislikes(dislikes + 1)}
          className="border rounded-full p-2"
        >
          <FaRegComments />
        </button>
        <button
          onClick={() => setDislikes(dislikes + 1)}
          className="border rounded-full p-2"
        >
          <LuShare2 />
        </button>
      </div>

      {/* Main blog content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 py-6">
        <div className="flex mb-6 border-b-gray-200 border-b-1 pb-3">
          <img
            src="/profiles/profile02.jpg"
            alt="Author"
            className="rounded-full w-8 h-8 mr-4"
          />

          <div className="text-sm font-medium w-full px-4 flex items-center gap-3">
            <span className="text-sm text-gray-500">{post.author}</span>
            <div className="text-xs text-gray-500">{post.date}</div>
            <button className="px-6 py-2 rounded-2xl border-gray-400 border-1 text-xs text-gray-500">
              Follow
            </button>
            <span className="text-xs text-gray-500">6 min read</span>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <img
          src={post.images}
          alt="Blog"
          className="w-full h-72 object-cover rounded mb-6"
        />

        <article className="prose prose-lg max-w-none">
          {post.content.split("\n").map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </article>

        <div className="mt-8 flex flex-wrap gap-2">
          {blog.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-300 px-2 py-1 rounded">
              #{tag}
            </span>
          ))}
        </div>

        {/* Comments Section */}
        <Comments />
      </main>
    </div>
  );
};

export default PostDetail;
