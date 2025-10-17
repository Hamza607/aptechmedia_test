import React, { useState, useEffect } from "react";
import logo from "../../assets/Images/lineframe.svg";
import green from "../../assets/Images/grouppass.svg";

const HeroSection = () => {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "ABC", href: "#abc" },
    { label: "Citizen", href: "#citizen" },
    { label: "Public", href: "#public" },
    { label: "Government", href: "#government" },
  ];

  const dropdownCategories = [
    "Category 1",
    "Category 2",
    "Category 3",
    "Category 4",
    "Category 5",
  ];
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isSidebarOpen &&
        !event.target.closest(".sidebar") &&
        !event.target.closest(".hamburger-btn")
      ) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSidebarOpen]);

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSidebarOpen]);

  return (
    <>
      <div className="relative overflow-hidden">
        <img
          src={logo}
          alt=""
          className="line_frame absolute h-[400px] md:h-[600px] lg:h-[800px] top-0 left-0 w-full object-cover"
        />

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/65 bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
        )}

        <div
          className={`sidebar fixed top-0 left-0 h-full w-[280px] bg-gradient-to-b from-[#04A16C] to-[#038558] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-6 border-b border-white/20">
            <h2 className="text-xl font-bold text-white">Menu</h2>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
              aria-label="Close menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto h-[calc(100%-80px)] py-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveMenu(item.label);
                  setIsSidebarOpen(false);
                }}
                className={`block px-6 py-4 text-base font-medium transition-colors duration-200 border-b border-white/10 relative ${
                  activeMenu === item.label
                    ? "text-white bg-white/10 border-l-4 border-l-yellow-400"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* More Menu Categories in Sidebar */}
            <div className="mt-4 px-6 py-2 text-xs font-semibold text-white/60 uppercase tracking-wider">
              More Options
            </div>
            {dropdownCategories.map((category, index) => (
              <a
                key={index}
                href={`#${category.toLowerCase().replace(" ", "-")}`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsSidebarOpen(false);
                }}
                className="block px-6 py-3 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-150 border-b border-white/10"
              >
                • {category}
              </a>
            ))}
          </div>
        </div>

        <nav className="relative z-30 py-4 md:py-6">
          <div className="container mx-auto px-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="hamburger-btn lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            <div className="hidden lg:flex gap-8 xl:gap-12 justify-center items-center text-base font-medium">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveMenu(item.label);
                  }}
                  className={`relative pb-2 w-[120px] transition-colors duration-200 menu-item ${
                    activeMenu === item.label
                      ? "text-white active"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`relative flex items-center gap-2 pb-2 transition-colors duration-200 menu-item ${
                    activeMenu === "More Menu"
                      ? "text-white active"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  More Menu
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl overflow-hidden">
                    {dropdownCategories.map((category, index) => (
                      <a
                        key={index}
                        href={`#${category.toLowerCase().replace(" ", "-")}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setIsDropdownOpen(false);
                        }}
                        className="block px-6 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-colors duration-150 border-b border-gray-100 last:border-b-0"
                      >
                        • {category}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="relative">
          <div className="container mx-auto px-4">
            <div className="flex flex-col-reverse lg:flex-row justify-between items-center lg:items-start relative min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
              <div className="w-full lg:w-auto order-2 lg:order-1 mt-8 lg:mt-0">
                <div className="z-[10] p-4 md:p-8 max-w-[600px] text-center lg:text-left">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-bold text-white mb-4">
                    <span className="font-light uppercase text-4xl sm:text-xl md:text-2xl">
                      {" "}
                      Welcome To
                    </span>{" "}
                    <br />
                    <span className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl">
                      PROVINCE
                    </span>
                    <br />
                    <span className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl">
                      {" "}
                      PAKISTAN
                    </span>
                  </h1>
                </div>
              </div>

              <img
                src={green}
                alt="Province Pakistan"
                className="w-full sm:w-[80%] md:w-[60%] lg:w-[50%] z-[10] order-1 lg:order-2 max-w-[500px] lg:max-w-none"
              />
            </div>

            <div className="absolute flex flex-row left-[50%] translate-x-[-50%] z-[20] bg-white rounded-full shadow-lg w-[90%] sm:w-[85%] md:w-[80%] max-w-[900px] overflow-hidden -bottom-[-10px] sm:-bottom-[-100px] md:-bottom-[-140px]">
              <input
                type="search"
                placeholder="Search Here"
                className="w-full outline-none border-none p-3 sm:p-4 text-sm sm:text-base rounded-full sm:rounded-l-full sm:rounded-r-none"
              />
              <button className="p-3 sm:p-4 text-white bg-[#04A16C] hover:bg-green-700 cursor-pointer transition-colors duration-200 w-full sm:w-auto sm:min-w-[180px] md:min-w-[259px] rounded-full sm:rounded-l-none sm:rounded-r-full font-medium">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
