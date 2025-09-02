import { posts } from "../data/post";

const Sidebar: React.FC = () => (
  <>
    <aside className="w-64 bg-white shadow p-4 space-y-4 sticky top-20 h-max">
      <h3 className="font-semibold text-lg">Trending on Medium</h3>
      <ul className="mt-2 space-y-1">
        <li className="text-sm"># TypeScript Tips</li>
        <li className="text-sm"># AI Trends 2025</li>
        <li className="text-sm"># React Hooks</li>
      </ul>
      <h3 className="text-lg font-bold">Tags</h3>
      <ul className="space-y-2">
        {[...new Set(posts.flatMap((b) => b.tags))].map((tag) => (
          <li
            key={tag}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            #{tag}
          </li>
        ))}
      </ul>
      <h3 className="font-semibold text-lg">Tags</h3>
      <div className="flex flex-wrap gap-2 mt-2">
        {["Tech", "AI", "React", "Startups"].map((tag) => (
          <span key={tag} className="text-xs bg-gray-100 px-2 py-1 rounded">
            #{tag}
          </span>
        ))}
      </div>
    </aside>
  </>
);

export default Sidebar;
