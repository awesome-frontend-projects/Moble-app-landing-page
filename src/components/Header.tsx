import { RiCloseFill, RiMenu4Fill } from "@remixicon/react";
import { navItems } from "../constant/data";
import { useState } from "react";
import { RemoveScroll } from "react-remove-scroll";

const Header = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="absolute top-0 left-0 w-full z-40 py-3.5 text-white transition-colors">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <a href="#" className="font-semibold text-3xl">
          Kinglo
        </a>

        {/* Mobile Menu */}
        <RemoveScroll enabled={isOpen}>
          <nav
            className={`lg:hidden fixed top-0 right-0 bg-zinc-100 h-screen w-full max-w-xs p-8 text-gray-800 flex flex-col z-40 transition-transform ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <button className="p-1.5 max-w-max" onClick={handleClick}>
              <RiCloseFill size={30} />
            </button>

            {/* list */}
            <ul className="mt-12 space-y-5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`font-semibold text-lg hover:text-purple-600 transition-colors ${
                      item.active ? "text-purple-600" : ""
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Btns */}
            <div className="mt-auto flex justify-evenly">
              <button className="btn bg-purple-600 text-white hover:bg-purple-800">
                Login
              </button>

              <button className="btn bg-zinc-200 hover:bg-zinc-400/40 text-gray-800">
                Get Started
              </button>
            </div>
          </nav>
        </RemoveScroll>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-12">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`py-1.5 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:bg-zinc-50 after:w-0 after:h-0.5 hover:after:w-full after:transition-[width] ${
                    item.active ? "after:w-full" : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Btns */}
          <div className="space-x-3">
            <button className="btn bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300">
              Login
            </button>
            <button className="btn bg-zinc-50 hover:bg-zinc-100 text-zinc-900">
              Get Started
            </button>
          </div>
        </div>

        {/* Menu icon */}
        <button className="lg:hidden" onClick={handleClick}>
          <RiMenu4Fill size={30} />
        </button>

        {/* Overlay */}
        <div
          className={`lg:hidden absolute bg-zinc-800/30 h-screen w-full top-0 left-0 backdrop-blur-md opacity-0 invisible z-30 transition-all ${
            isOpen ? "opacity-100 visible" : ""
          }`}
          onClick={handleClick}
        />
      </div>
    </header>
  );
};

export default Header;
