const links = [
  { to: "/", label: "Home", end: true },
  { to: "/students", label: "Students" },
  { to: "/officers", label: "Officers" },
  { to: "/clearance-types", label: "Clearance types" },
  { to: "/departments", label: "Departments" },
  { to: "/clearance-requests", label: "Clearance requests" },
];

import { NavLink, Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="mx-auto w-[90%] p-4">
      <header className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">GradClear</h1>
        <nav className="mt-3 flex gap-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive
                  ? "font-bold text-blue-500 underline"
                  : "text-gray-600 hover:text-gray-900"
              }
            >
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
