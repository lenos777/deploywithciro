import React from "react";

interface NavbarProps {
  title: string;
  onHamburgerClick: () => void;
  onAddDiscipleClick: () => void;
  showAddDiscipleBtn?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ title, onHamburgerClick, onAddDiscipleClick, showAddDiscipleBtn = true }) => (
  <nav className="flex items-center justify-between mb-6 md:hidden">
    <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">{title}</h1>
    {showAddDiscipleBtn && (
      <button
        className="px-4 py-2 bg-yellow-400 text-green-900 font-semibold rounded-lg text-sm hover:bg-yellow-300 transition ml-4"
        onClick={onAddDiscipleClick}
      >
        Shogird qo'shish
      </button>
    )}
  </nav>
);

export default Navbar; 