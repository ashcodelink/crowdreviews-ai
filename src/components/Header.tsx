// src/components/Header.tsx
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import {
  IoSearchOutline,
  IoLogOutOutline,
  IoHomeOutline,
} from "react-icons/io5";

interface HeaderProps {
  onLogout?: () => void;
  isAuthenticated: boolean;
}

const Header: React.FC<HeaderProps> = ({ onLogout, isAuthenticated }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  console.log(isAuthenticated);

  return (
    <header className="w-full border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 bg-white z-50">
      <div className="text-xl font-bold text-gray-900">CrowdReviews</div>
      <div className="relative hidden md:block w-1/4 lg:w-64">
        <span className="absolute inset-y-0 left-3 flex items-center text-gray-500">
          <IoSearchOutline />
        </span>
        <input
          type="text"
          placeholder="Search Medium"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-2 w-full bg-gray-100 text-sm text-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all"
        />
      </div>
      <nav>
        <ul className="flex items-center space-x-6 place-items-center">
          <li>
            <button
              onClick={() => navigate("/")}
              className="text-gray-700 hover:text-gray-900 text-sm flex items-center"
            >
              <IoHomeOutline className="mr-2" />
              <span>Home</span>
            </button>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <button
                  onClick={() => navigate("/write")}
                  className="text-gray-700 hover:text-gray-900 text-sm flex items-center"
                >
                  <FiEdit2 className="mr-2" />
                  <span>Write</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onLogout}
                  className="text-gray-700 hover:text-gray-900 flex items-center"
                >
                  <IoLogOutOutline className="mr-2" />
                  <span>Logout</span>
                </button>
              </li>
            </>
          ) : (
            <li>
              <button
                onClick={() => navigate("/login")}
                className="text-gray-700 hover:text-gray-900 text-sm flex items-center"
              >
                Login
              </button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
