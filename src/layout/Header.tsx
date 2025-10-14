import React from "react";
import ThemeToggle from "../components/ThemeToggle";

interface HeaderProps {
}

const Header: React.FC<HeaderProps> = () => {
  return (
    <div className="fixed flex items-center justify-between w-full max-w-md">
      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Header;
