import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiImage, FiVideo, FiCode } from "react-icons/fi";

interface ContentBlock {
  type: "text" | "image" | "video" | "embed";
  content: string;
}

const initialBlock: ContentBlock = { type: "text", content: "" };

const CreatePostPage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([
    initialBlock,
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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  const handleTextBlockChange = (index: number, text: string) => {
    setContentBlocks((blocks) =>
      blocks.map((block, i) =>
        i === index ? { ...block, content: text } : block
      )
    );
  };

  const handlePlusClick = (index: number, event: React.MouseEvent) => {
    setActiveBlockIndex(index);
    setShowMediaOptions(true);
    const rect = (event.target as HTMLDivElement).getBoundingClientRect();
    setMediaOptionsPosition({
      top: rect.top + window.scrollY + rect.height / 2 - 10,
      left: rect.left + window.scrollX + rect.width + 5,
    });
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

  // Handle image upload
  const handleImageUpload = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setContentBlocks((blocks) =>
        blocks.map((block, i) =>
          i === index ? { ...block, content: reader.result as string } : block
        )
      );
    };
    reader.readAsDataURL(file);
  };

  // Handle video URL input
  const handleVideoUrlChange = (index: number, url: string) => {
    setContentBlocks((blocks) =>
      blocks.map((block, i) =>
        i === index ? { ...block, content: url } : block
      )
    );
  };

  // Handle embed code input
  const handleEmbedChange = (index: number, code: string) => {
    setContentBlocks((blocks) =>
      blocks.map((block, i) =>
        i === index ? { ...block, content: code } : block
      )
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    // Collect form data
    const postData = {
      title,
      content: contentBlocks,
    };

    console.log(postData);
    // Submit logic here (API call)
    alert("Post submitted successfully!");
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 relative">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="w-full text-3xl font-bold mb-6 border-b border-gray-300 focus:outline-none placeholder-gray-400 bg-transparent"
          placeholder="Title"
          value={title}
          onChange={handleTitleChange}
          maxLength={120}
        />

        {contentBlocks.map((block, index) => (
          <div key={index} className="relative group mb-6">
            {block.type === "text" && (
              <textarea
                className="w-full min-h-[80px] text-lg bg-transparent resize-none outline-none placeholder-gray-400 border-b border-gray-100 focus:border-green-400 transition"
                placeholder={
                  index === 0 ? "Start writing your story..." : "Write more..."
                }
                value={block.content}
                onChange={(e) => handleTextBlockChange(index, e.target.value)}
              />
            )}
            {block.type === "image" && (
              <div className="flex flex-col items-center justify-center border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                {block.content ? (
                  <img
                    src={block.content}
                    alt="Uploaded"
                    className="max-h-64 rounded mb-2"
                  />
                ) : (
                  <>
                    <label className="cursor-pointer text-green-600 font-medium mb-2">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleImageUpload(index, e.target.files[0]);
                          }
                        }}
                      />
                      Click to upload image
                    </label>
                    <span className="text-xs text-gray-400">
                      Supported: JPG, PNG, GIF
                    </span>
                  </>
                )}
              </div>
            )}
            {block.type === "video" && (
              <div className="flex flex-col items-center border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                {block.content ? (
                  <iframe
                    src={block.content}
                    title="Video"
                    className="w-full h-48 rounded"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : (
                  <input
                    type="url"
                    className="w-full px-3 py-2 border rounded focus:outline-none"
                    placeholder="Paste video URL (YouTube, Vimeo...)"
                    value={block.content}
                    onChange={(e) =>
                      handleVideoUrlChange(index, e.target.value)
                    }
                  />
                )}
              </div>
            )}
            {block.type === "embed" && (
              <div className="flex flex-col border border-dashed border-gray-400 rounded-lg p-4 bg-gray-50">
                <textarea
                  className="w-full px-3 py-2 border rounded focus:outline-none"
                  placeholder="Paste embed code (e.g. tweet, codepen...)"
                  value={block.content}
                  onChange={(e) => handleEmbedChange(index, e.target.value)}
                  rows={3}
                />
                {block.content && (
                  <div
                    className="mt-2"
                    dangerouslySetInnerHTML={{ __html: block.content }}
                  />
                )}
              </div>
            )}
            <div
              ref={plusIconRef}
              className="absolute left-[-2.5rem] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-gray-400 hover:text-green-500"
              onClick={(event) => handlePlusClick(index, event)}
              tabIndex={0}
              aria-label="Add block"
            >
              <FiPlus className="w-6 h-6" />
            </div>
          </div>
        ))}

        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded shadow focus:outline-none transition"
          >
            Publish
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-6 rounded shadow focus:outline-none transition"
          >
            Cancel
          </button>
        </div>
      </form>

      {showMediaOptions && mediaOptionsPosition && (
        <div
          ref={mediaOptionsRef}
          style={{
            top: mediaOptionsPosition.top,
            left: mediaOptionsPosition.left,
            position: "absolute",
            zIndex: 30,
          }}
          className="flex flex-col bg-white shadow-lg rounded-lg p-2 gap-1"
        >
          <button
            onClick={() => insertMedia("image")}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition"
          >
            <FiImage className="w-5 h-5" />
            Image
          </button>
          <button
            onClick={() => insertMedia("video")}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition"
          >
            <FiVideo className="w-5 h-5" />
            Video
          </button>
          <button
            onClick={() => insertMedia("embed")}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded transition"
          >
            <FiCode className="w-5 h-5" />
            Embed
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatePostPage;
