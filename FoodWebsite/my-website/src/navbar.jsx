import { NavLink, useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./authSlice";
import CartDrawer from "./CartDrawer";
import { useState, useRef, useEffect } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/food", label: "Food" },
  { to: "/cart", label: "Cart" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const cartCount = useSelector((state) => state.carts.items.length);
  const { isAuthenticated, currentUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [cartOpen, setCartOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // mobile hamburger menu
  const dropRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Escape closes everything that is open
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { setDropOpen(false); setMenuOpen(false); setCartOpen(false); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the cart drawer is open
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [cartOpen]);

  // If the screen grows to desktop size (rotate / resize), close the mobile menu
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => { if (e.matches) setMenuOpen(false); };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const linkClass = ({ isActive }) =>
    isActive ? "text-red-500 font-semibold" : "hover:text-red-500 transition";

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-3 transition ${
      isActive ? "bg-red-50 font-semibold text-red-500" : "hover:bg-gray-50 hover:text-red-500"
    }`;

  const handleLogout = () => {
    dispatch(logout());
    setDropOpen(false);
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6">

        {/* Logo */}
        <NavLink to="/" onClick={() => setMenuOpen(false)} className="flex min-w-0 items-center space-x-2">
          <img src={logo} alt="FoodApp Logo" className="h-9 w-auto sm:h-10" />
          <span className="truncate text-lg font-bold text-red-500 sm:text-xl">Fresh Bites</span>
        </NavLink>

        {/* Menu (desktop / tablet) */}
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          {navLinks.map(({ to, label }) => (
            <li key={to}><NavLink to={to} className={linkClass}>{label}</NavLink></li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="flex shrink-0 items-center gap-1 text-gray-700 sm:gap-3">

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative p-2 hover:bg-gray-100 rounded"
          >
            <i className="ri-shopping-basket-line text-2xl text-gray-800"></i>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <CartDrawer open={cartOpen} setOpen={setCartOpen} />

          {/* User Dropdown */}
          <div className="relative" ref={dropRef}>
            <button
              onClick={() => isAuthenticated ? setDropOpen(!dropOpen) : navigate("/login")}
              aria-label={isAuthenticated ? "Account menu" : "Login"}
              className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 transition"
            >
              <i className={`ri-user-line text-2xl ${isAuthenticated ? "text-red-500" : "text-gray-800"}`}></i>
              {isAuthenticated && (
                <span className="text-xs text-red-500 font-medium hidden md:block max-w-20 truncate">
                  {currentUser?.fullName?.split(" ")[0]}
                </span>
              )}
            </button>

            {/* Dropdown Menu */}
            {dropOpen && isAuthenticated && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-800 truncate">{currentUser?.fullName}</p>
                  <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                </div>
                {[
                  { to: "/profile", icon: "ri-user-line", label: "My Profile" },
                  { to: "/my-orders", icon: "ri-file-list-3-line", label: "My Orders" },
                ].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setDropOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition"
                  >
                    <i className={`${item.icon} text-base`}></i> {item.label}
                  </NavLink>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition border-t border-gray-100 mt-1"
                >
                  <i className="ri-logout-box-line text-base"></i> Logout
                </button>
              </div>
            )}
          </div>

          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="p-2 rounded hover:bg-gray-100 transition md:hidden"
          >
            <i className={`${menuOpen ? "ri-close-line" : "ri-menu-line"} text-2xl text-gray-800`}></i>
          </button>

        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="border-t border-gray-100 md:hidden">
          <ul className="flex flex-col px-4 py-2 font-medium text-gray-700 sm:px-6">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} onClick={() => setMenuOpen(false)} className={mobileLinkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
