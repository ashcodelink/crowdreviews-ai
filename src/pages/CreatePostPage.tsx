import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiImage, FiVideo, FiCode } from "react-icons/fi"; // Example icons

interface ContentBlock {
  type: "text" | "image" | "video" | "embed";
  content: string;
}

const CreatePostPage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([
    { type: "text", content: "" },
  ]);
  const [showMediaOptions, setShowMediaOptions] = useState(false);
  const [mediaOptionsPosition, setMediaOptionsPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const [activeBlockIndex, setActiveBlockIndex] = useState<number | null>(null);
  const plusIconRef = useRef<HTMLDivElement>(null);
  const mediaOptionsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mediaOptionsRef.current &&
        !mediaOptionsRef.current.contains(event.target as Node) &&
        plusIconRef.current &&
        !plusIconRef.current.contains(event.target as Node)
      ) {
        setShowMediaOptions(false);
        setActiveBlockIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setShowMediaOptions]);

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const handleTextBlockChange = (index: number, text: string) => {
    const newBlocks = contentBlocks.map((block, i) =>
      i === index ? { ...block, content: text } : block
    );
    setContentBlocks(newBlocks);
  };

  const handlePlusClick = (index: number, event: React.MouseEvent) => {
    setActiveBlockIndex(index);
    setShowMediaOptions(true);
    const rect = (event.target as HTMLDivElement).getBoundingClientRect();
    setMediaOptionsPosition({
      top: rect.top + window.scrollY + rect.height / 2 - 10,
      left: rect.left + window.scrollX + rect.width + 5,
    }); // Adjusted left position
  };

  const insertMedia = (type: ContentBlock["type"]) => {
    setShowMediaOptions(false);
    if (activeBlockIndex !== null) {
      const newBlocks = [...contentBlocks];
      newBlocks.splice(activeBlockIndex + 1, 0, { type, content: "" });
      setContentBlocks(newBlocks);
      setActiveBlockIndex(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log("Submitting post:", { title, contentBlocks });
    alert("Post submitted successfully!");
    navigate("/");
  };

  return (
    <div className="container mx-auto p-4 relative">
      <input
        type="text"
        className="block w-full py-2 text-3xl font-bold mb-4 text-gray-800 border-b-2 border-gray-300 outline-none placeholder-gray-500"
        placeholder="Title"
        value={title}
        onChange={handleTitleChange}
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        {contentBlocks.map((block, index) => (
          <div key={index} className="relative">
            {block.type === "text" && (
              <textarea
                className="block w-full py-2 text-lg text-gray-700 outline-none placeholder-gray-500"
                placeholder={index === 0 ? "Start writing..." : ""}
                value={block.content}
                onChange={(e) => handleTextBlockChange(index, e.target.value)}
              />
            )}
            {block.type === "image" && (
              <div className="bg-gray-100 border border-dashed border-gray-400 p-4 text-center text-gray-600">
                [Image Placeholder - You'll need to implement image upload]
              </div>
            )}
            {block.type === "video" && (
              <div className="bg-gray-100 border border-dashed border-gray-400 p-4 text-center text-gray-600">
                [Video Placeholder - You'll need to implement video
                embed/upload]
              </div>
            )}
            {block.type === "embed" && (
              <div className="bg-gray-100 border border-dashed border-gray-400 p-4 text-center text-gray-600">
                [Embed Placeholder - You'll need to implement embed code
                handling]
              </div>
            )}
            <div
              ref={plusIconRef}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-6 cursor-pointer text-gray-400 hover:text-gray-600"
              onClick={(event) => handlePlusClick(index, event)}
            >
              <FiPlus className="w-5 h-5" />
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-4"
        >
          Publish Post
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded ml-2 focus:outline-none focus:shadow-outline mt-4"
        >
          Cancel
        </button>
      </form>

      {showMediaOptions && mediaOptionsPosition && (
        <div
          ref={mediaOptionsRef}
          style={{
            top: mediaOptionsPosition.top,
            left: mediaOptionsPosition.left,
            display: "flex",
          }}
          className="absolute bg-white shadow-md rounded-md p-2 z-20"
        >
          <button
            onClick={() => insertMedia("image")}
            className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded flex items-center"
          >
            <FiImage className="w-5 h-5 mr-2" />
            Image
          </button>
          <button
            onClick={() => insertMedia("video")}
            className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded flex items-center"
          >
            <FiVideo className="w-5 h-5 mr-2" />
            Video
          </button>
          <button
            onClick={() => insertMedia("embed")}
            className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded flex items-center"
          >
            <FiCode className="w-5 h-5 mr-2" />
            Embed
          </button>
          {/* Add more options as needed */}
        </div>
      )}
    </div>
  );
};

export default CreatePostPage;
