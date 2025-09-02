// src/pages/Home.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { posts } from "../data/post";
import Sidebar from "./Sidebar";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import type { Post } from "../types/types";

const Home = () => {
  const [search, setSearch] = useState("");
  // const [posts, setPosts] = useState<Post>([]);

  // const blogs = posts.filter(
  //   (post) =>
  //     post.title.toLowerCase().includes(search.toLowerCase()) ||
  //     post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
  //     post.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))
  // );

  // const fetchBlogs = async () => {
  //   await fetch("http://localhost:5000/api/posts")
  //     .then((res) => res.json())
  //     .then((data) => {
  //       setPosts(data); // NOT data.data
  //     })
  //     .catch((error) => {
  //       console.error("Failed to fetch posts:", error);
  //     });
  // };

  useEffect(() => {
    // fetchBlogs();
  }, []); // Only run once on component mount

  return (
    <div className="max-w-6xl mx-auto flex gap-5 py-8 px-4">
      <main className="flex-1">
        <h2 className="text-3xl font-semibold mb-6">Latest Articles</h2>
        <div className="space-y-6">
          {posts.map((blog) => (
            <div
              key={blog.id + "ai"}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Content Left */}
              <div className="flex-1">
                <Link
                  to={`/post/${blog.id}`}
                  className="text-xl font-bold text-gray-600 hover:underline"
                >
                  {blog.title || ""}
                </Link>
                <p className="text-sm text-gray-500 mt-1">
                  By <span className="space-x-2 font-bold">{blog.author}</span>{" "}
                  on{" "}
                  <span className="space-x-2 font-bold">{blog.created_at}</span>
                </p>
                <div className="mt-2 text-sm text-gray-600 space-x-2 font-bold">
                  {/* {blog.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))} */}
                </div>
                <p className="mt-3 text-gray-700">{blog.content}</p>
                <Link
                  to={`/post/${blog.id}`}
                  className="text-blue-600 hover:underline py-3 flex items-center"
                >
                  <span> Read more</span>{" "}
                  <MdOutlineArrowRightAlt className="ml-4" />
                </Link>
              </div>

              <div className="w-full md:w-64 flex-shrink-0">
                <img
                  src={blog.images}
                  alt={blog.title}
                  className="w-full h-40 md:h-48 object-cover rounded"
                />
              </div>
            </div>
          ))}
        </div>
      </main>
      <Sidebar />
    </div>
  );
};

export default Home;
