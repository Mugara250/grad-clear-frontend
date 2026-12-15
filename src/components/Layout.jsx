const links = [
  { to: "/", label: "Home", end: true },
  { to: "/students", label: "Students" },
  { to: "/officers", label: "Officers" },
  { to: "/clearance-types", label: "Clearance types" },
  { to: "/departments", label: "Departments" },
  { to: "/clearance-requests", label: "Clearance requests" },
];

import React from "react";
import { NavLink, Outlet } from "react-router";

const Layout = () => {
  return (
    <div>
      <header>
        <h1>GradClear</h1>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
