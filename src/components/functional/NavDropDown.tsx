import React, { useEffect, useState } from "react";

interface NavChild {
  name: string;
  url: string;
}

interface NavMenu {
  name: string;
  url: string;
  hasChildren?: boolean;
  children?: NavChild[];
}

interface Props {
  menu: NavMenu;
  pathname: string;
}

const NavDropDown: React.FC<Props> = ({ menu, pathname }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    setShowDropdown(false);
  }, [pathname]);

  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  return (
    <li className="nav-item nav-dropdown group relative">
      <button
        type="button"
        onClick={() => setShowDropdown((prev) => !prev)}
        className="nav-link inline-flex items-center cursor-pointer bg-transparent border-0"
        aria-expanded={showDropdown}
      >
        {menu.name}
        <svg
          className={`h-4 w-4 fill-current transition duration-300 lg:rotate-0 lg:group-hover:rotate-180 ${
            showDropdown ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
        >
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </button>

      <ul
        className={`nav-dropdown-list ${
          showDropdown ? "block" : "hidden"
        } lg:group-hover:block lg:invisible lg:absolute lg:block lg:opacity-0 lg:group-hover:visible lg:group-hover:opacity-100`}
      >
        {menu.children?.map((child) => {
          const isActive = normalizedPath === child.url;
          return (
            <li className="nav-dropdown-item" key={child.url}>
              <a
                href={child.url}
                aria-label={child.name}
                className={`nav-dropdown-link block ${isActive ? "active" : ""}`}
              >
                {child.name}
              </a>
            </li>
          );
        })}
      </ul>
    </li>
  );
};

export default NavDropDown;
