/**
 * Sidebar Component
 * Dynamic sidebar navigation that adapts based on vendor type
 * Supports all vendor roles: VEGETABLE, DAIRY, SEAFOODMEAT, WOMEN, DOCTOR
 */

import React, { useState, useEffect, useRef } from "react";
import {
  NavLink,
  Outlet,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  HomeIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  BoltIcon,
  CogIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { Search, Bell } from "lucide-react";
import { getDashboardRoute } from "../../../utils/constants";
import Logo from "../../../assets/logo00.png";

export default function Sidebar({ vendorType }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 700);

  // Search states
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Get base dashboard route for current vendor type
  const baseDashboardRoute = getDashboardRoute(vendorType);

  // Map vendor type to route prefix
  const getRoutePrefix = () => {
    const roleMap = {
      VEGETABLE: "vegetable",
      DAIRY: "dairy",
      SEAFOODMEAT: "meat",
      WOMEN: "women",
      DOCTOR: "doctor",
    };
    return roleMap[vendorType] || "vegetable";
  };

  const routePrefix = getRoutePrefix();

  // Base menu items - will be customized per vendor type
  const baseMenuItems = [
    { name: "Dashboard", icon: HomeIcon },
    { name: "Products", icon: CubeIcon }, // Products List साठी placeholder
    { name: "Orders", icon: ClipboardDocumentListIcon },
    { name: "Consumer", icon: UserIcon },
    { name: "Profile", icon: UserIcon },
  ];

  // Customize menu items based on vendor type
  const finalMenuItems = baseMenuItems
    .map((item) => {
      if (item.name === "Dashboard") {
        return {
          ...item,
          path: `${baseDashboardRoute}`,
        };
      }
      if (item.name === "Products") {
        // Doctors don't have products
        if (vendorType === "DOCTOR") {
          return null;
        }
        // Products List Page
        return {
          ...item,
          name: "Products List",
          path: `${baseDashboardRoute}/products`,
        };
      }
      if (item.name === "Orders") {
        return {
          ...item,
          path: `${baseDashboardRoute}/orders`,
        };
      }
      if (item.name === "Consumer") {
        if (vendorType === "DOCTOR") {
          return {
            ...item,
            name: "Patients",
            path: `${baseDashboardRoute}/patients`,
          };
        }
        return {
          ...item,
          path: `${baseDashboardRoute}/consumer`,
        };
      }
      if (item.name === "Profile") {
        return {
          ...item,
          path: `${baseDashboardRoute}/profile`,
        };
      }
      return {
        ...item,
        path: `${baseDashboardRoute}/${item.name.toLowerCase()}`,
      };
    })
    .filter(Boolean); // Remove null items

  // Doctor-specific menu items
  const doctorMenuItems =
    vendorType === "DOCTOR"
      ? [
          {
            name: "Appointments",
            icon: ClipboardDocumentListIcon,
            path: `${baseDashboardRoute}/appointments`,
          },
          {
            name: "Prescriptions",
            icon: DocumentTextIcon,
            path: `${baseDashboardRoute}/prescriptions`,
          },
        ]
      : [];

  const financialItems = [
    {
      name: "Transaction",
      icon: CurrencyDollarIcon,
      path: `${baseDashboardRoute}/transaction`,
    },
    {
      name: "Invoice",
      icon: DocumentTextIcon,
      path: `${baseDashboardRoute}/invoice`,
    },
  ];

  const toolsItems = [
    {
      name: "Settings",
      icon: CogIcon,
      path: `${baseDashboardRoute}/settings`,
    },
    {
      name: "Notifications",
      icon: Bell,
      path: `${baseDashboardRoute}/notifications`,
    },
  ];

  // Combine all items for search
  const allItems = [
    ...finalMenuItems,
    ...doctorMenuItems,
    ...financialItems,
    ...toolsItems,
  ];

  const getPageTitle = () => {
    // ... (logic remains the same)
    const current = allItems.find((item) =>
      location.pathname.startsWith(item.path)
    );
    if (current) return current.name;

    // Check for dashboard route
    if (
      location.pathname === baseDashboardRoute ||
      location.pathname.startsWith(baseDashboardRoute + "/")
    ) {
      // Extract page name from path
      const pathParts = location.pathname.split("/").filter(Boolean);
      const lastPart = pathParts[pathParts.length - 1];
      if (lastPart === routePrefix) return "Dashboard";

      // Capitalize first letter of page name
      return (
        lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace(/-/g, " ")
      );
    }

    return "Dashboard";
  };

  const pageTitle = getPageTitle();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 700);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestionsOpen(false);
      }
    }
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // compute suggestions
  const suggestions = searchText.trim()
    ? allItems.filter((it) =>
        it.name.toLowerCase().includes(searchText.trim().toLowerCase())
      )
    : [];

  // when toggling search open, focus input
  useEffect(() => {
    if (showSearch && inputRef.current) {
      inputRef.current.focus();
      setSuggestionsOpen(Boolean(searchText));
    } else {
      setSuggestionsOpen(false);
    }
  }, [showSearch]);

  // keyboard navigation (Enter to go to first suggestion)
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (suggestions.length > 0) {
        handleSelectSuggestion(suggestions[0]);
      }
    } else if (e.key === "Escape") {
      setShowSearch(false);
      setSearchText("");
      setSuggestionsOpen(false);
    }
  };

  const handleSelectSuggestion = (item) => {
    // navigate to the route, close everything
    navigate(item.path);
    setShowSearch(false);
    setSearchText("");
    setSuggestionsOpen(false);
    if (isMobile) setIsOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-white font-sans">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 flex flex-col w-64 h-screen bg-white border-r border-gray-200 -pt-2 pb-4 px-6 transition-transform duration-300 ease-in-out
        ${
          isMobile
            ? isOpen
              ? "translate-x-0"
              : "-translate-x-full"
            : "translate-x-0"
        }
      `}
      >
        <Link
          to="/"
          className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 overflow-hidden transform -translate-y-4 sm:-translate-y-5 md:-translate-y-6"
        >
          <img src={Logo} alt="Logo" className="w-full h-full object-contain" />
        </Link>

        <nav className="flex-1 flex flex-col gap-4 overflow-y-auto pb-6 scrollbar-hide">
          <style>{`
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>

          <h2 className="text-gray-500 uppercase text-xs font-bold mb-2 select-none">
            Menu
          </h2>
          {/* Main menu items */}
          {finalMenuItems.map(({ name, icon: Icon, path }) => (
            <NavLink
              key={name}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#7c982d] text-white"
                    : "text-gray-600 hover:bg-[#e7f5e8]"
                }`
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              <Icon className="w-5 h-5" />
              {name}
            </NavLink>
          ))}

          {/* Doctor-specific menu items */}
          {doctorMenuItems.length > 0 && (
            <>
              {doctorMenuItems.map(({ name, icon: Icon, path }) => (
                <NavLink
                  key={name}
                  to={path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                      isActive
                        ? "bg-[#7c982d] text-white"
                        : "text-gray-600 hover:bg-[#e7f5e8]"
                    }`
                  }
                  onClick={() => isMobile && setIsOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  {name}
                </NavLink>
              ))}
            </>
          )}

          <h2 className="text-gray-500 uppercase text-xs font-bold mt-6 mb-2 select-none">
            Financial
          </h2>
          {financialItems.map(({ name, icon: Icon, path }) => (
            <NavLink
              key={name}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#7c982d] text-white"
                    : "text-gray-600 hover:bg-[#e7f5e8]"
                }`
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              <Icon className="w-5 h-5" />
              {name}
            </NavLink>
          ))}

          <h2 className="text-gray-500 uppercase text-xs font-bold mt-6 mb-2 select-none">
            Tools
          </h2>
          {toolsItems.map(({ name, icon: Icon, path }) => (
            <NavLink
              key={name}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#7c982d] text-white"
                    : "text-gray-600 hover:bg-[#e7f5e8]"
                }`
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              <Icon className="w-5 h-5" />
              {name}
            </NavLink>
          ))}

          <Link to="/subscription">
            <div className="mt-6 bg-gray-900 text-white rounded-2xl p-5 flex gap-4 items-start cursor-pointer select-none hover:bg-gray-800 transition">
              <div className="p-3 bg-yellow-400 rounded-lg">
                <BoltIcon className="w-6 h-6 text-gray-900" />
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <h3 className="font-semibold text-sm">Upgrade Pro</h3>
                <p className="text-xs opacity-80">
                  Discover the benefits of an upgraded account.
                </p>
                <button className="mt-3 bg-[#7c982d] hover:bg-[#fff] hover:text-black transition rounded-lg text-xs font-bold py-2 px-4 w-max">
                  Upgrade $30
                </button>
              </div>
            </div>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          !isMobile ? "ml-64" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="flex items-center justify-between p-4  bg-white border-b border-gray-100 sticky top-0 z-30">
          <h1 className="text-xl font-bold text-[#7c982d]">{pageTitle}</h1>

          {/* --- SEARCH AREA (responsive) --- */}
          <div className="flex items-center space-x-4 relative" ref={searchRef}>
            {/* ---------- MOBILE: Icon-only button ---------- */}
            {isMobile ? (
              <>
                <button
                  className="p-2 text-[#fff] bg-[#7c982d] rounded-full hover:bg-[#fff] hover:text-[#7c982d] transition"
                  onClick={() => {
                    // open mobile search sheet
                    setShowSearch(true);
                    setTimeout(() => {
                      if (inputRef.current) inputRef.current.focus();
                    }, 50);
                  }}
                  aria-label="Open search"
                >
                  <Search size={20} />
                </button>

                {/* Mobile search sheet / modal */}
                {showSearch && (
                  <div
                    className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4"
                    onClick={() => {
                      // Clicking backdrop closes mobile sheet
                      setShowSearch(false);
                      setSuggestionsOpen(false);
                    }}
                  >
                    <div
                      className="w-full max-w-md bg-white rounded-xl shadow-lg overflow-hidden"
                      onClick={(e) => e.stopPropagation()}
                      role="dialog"
                      aria-modal="true"
                    >
                      {/* header */}
                      <div className="flex items-center justify-between px-4 py-3 border-b">
                        <div className="text-sm font-semibold">Search</div>
                        <button
                          onClick={() => {
                            setShowSearch(false);
                            setSuggestionsOpen(false);
                          }}
                          className="p-2 rounded hover:bg-gray-100"
                          aria-label="Close search"
                        >
                          ✕
                        </button>
                      </div>

                      {/* body: input + suggestions */}
                      <div className="p-3">
                        <input
                          ref={inputRef}
                          type="text"
                          value={searchText}
                          onChange={(e) => {
                            setSearchText(e.target.value);
                            setSuggestionsOpen(Boolean(e.target.value.trim()));
                          }}
                          onKeyDown={handleKeyDown}
                          placeholder="Search pages..."
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-[#7c982d] outline-none"
                          aria-label="Search pages"
                        />

                        {/* suggestions */}
                        {suggestionsOpen && suggestions.length > 0 && (
                          <div className="mt-3 max-h-72 overflow-auto">
                            {suggestions.slice(0, 12).map((s) => (
                              <button
                                key={s.path}
                                onClick={() => {
                                  handleSelectSuggestion(s);
                                  setShowSearch(false);
                                  setSuggestionsOpen(false);
                                }}
                                className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-3"
                              >
                                <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center">
                                  {s.icon ? (
                                    <s.icon className="w-4 h-4 text-gray-600" />
                                  ) : null}
                                </div>
                                <div className="flex-1">
                                  <div className="font-medium text-gray-800">
                                    {s.name}
                                  </div>
                                  <div className="text-xs text-gray-500 truncate">
                                    {s.path}
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* no results */}
                        {suggestionsOpen && suggestions.length === 0 && (
                          <div className="mt-3 text-sm text-gray-500">
                            No results for “{searchText}”
                          </div>
                        )}
                      </div>

                      {/* footer */}
                      <div className="px-3 py-2 border-t text-right">
                        <button
                          onClick={() => {
                            setSearchText("");
                            setSuggestionsOpen(false);
                            inputRef.current?.focus();
                          }}
                          className="text-sm text-[#3c8f40] font-medium"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* ---------- DESKTOP: inline input (unchanged look) ---------- */
              <div className="relative w-full sm:w-auto">
                <input
                  ref={inputRef}
                  type="text"
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setSuggestionsOpen(Boolean(e.target.value.trim()));
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search pages..."
                  className="
          w-64 px-4 py-2 
          rounded-xl border border-gray-300 
          shadow-sm bg-white text-gray-700
          focus:ring-2 focus:ring-[#7c982d] focus:border-[#7c982d]
          transition-all duration-200
        "
                  aria-label="Search pages"
                />

                {/* Suggestions popup for desktop */}
                {suggestionsOpen && suggestions.length > 0 && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-100 z-50 overflow-hidden">
                    <div className="py-2">
                      {suggestions.slice(0, 8).map((s) => (
                        <button
                          key={s.path}
                          onClick={() => handleSelectSuggestion(s)}
                          className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-3 text-sm"
                        >
                          <span className="w-4 h-4 text-gray-500">
                            {s.icon ? <s.icon className="w-4 h-4" /> : null}
                          </span>
                          <div className="flex-1">
                            <div className="font-medium text-gray-800">
                              {s.name}
                            </div>
                            <div className="text-xs text-gray-500 truncate">
                              {s.path}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="border-t px-3 py-2 text-xs text-gray-500 flex justify-between items-center">
                      <span>{suggestions.length} result(s)</span>
                      <button
                        onClick={() => {
                          setSearchText("");
                          setSuggestionsOpen(false);
                          inputRef.current?.focus();
                        }}
                        className="text-sm text-[#3c8f40] font-medium"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                )}

                {/* No results (desktop) */}
                {suggestionsOpen && suggestions.length === 0 && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-100 z-50 px-4 py-3 text-sm text-gray-500">
                    No results for “{searchText}”
                  </div>
                )}
              </div>
            )}

            {/* Notifications */}
            <Link
              to={`${baseDashboardRoute}/notifications`}
              className="p-2 text-[#fff] bg-[#7c982d] hover:text-[#7c982d] rounded-full hover:bg-[#fff] transition"
            >
              <Bell size={20} />
            </Link>

            {/* Profile */}
            <Link to={`${baseDashboardRoute}/profile`}>
              <div className="w-9 h-9 rounded-full overflow-hidden">
                <img
                  src="https://tse1.explicit.bing.net/th/id/OIP.Gl98dHdMMhgZqUepe8f_pwAAAA?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>

            {/* Mobile Sidebar Toggle */}
            {isMobile && (
              <button
                className="p-2 bg-gray-100 text-black rounded-lg shadow-md hover:bg-[#327b36] transition"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Sidebar"
              >
                {isOpen ? (
                  <XMarkIcon className="w-6 h-6" />
                ) : (
                  <Bars3Icon className="w-6 h-6" />
                )}
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
