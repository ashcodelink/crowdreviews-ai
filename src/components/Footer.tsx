import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-4 text-center text-gray-600 border-t">
      <div className="container mx-auto px-4">
        <p>
          &copy; {new Date().getFullYear()} Crowd Reviews. All rights reserved.
        </p>
        {/* You can add more links or information here */}
      </div>
    </footer>
  );
};

export default Footer;
