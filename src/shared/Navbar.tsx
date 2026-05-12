import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navItems = (
    <>
      <li>
        <a>Item 1</a>
      </li>

      {/* ITEM 2 - RESPONSIVE DROPDOWN */}
      <li className="lg:relative">
        {/* MOBILE VERSION (click based) */}
        <details className="lg:hidden">
          <summary>Item 2</summary>

          <ul>
            <li>
              <a>Subitem 1</a>
            </li>
            <li>
                <details>
                    <summary>Subitem 2</summary>
                    <ul>
                        <li>
                            <a>Deep Item 1</a>
                        </li>
                    </ul>
                </details>
            </li>

            <li>
              <details>
                <summary>Subitem 3</summary>
                <ul>
                  <li>
                    <a>Deep Item 1</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </details> 

        {/* DESKTOP VERSION (hover based) */}
        <div className="hidden lg:block group relative">
          <a className="cursor-pointer">Item 2</a>

          {/* FIRST LEVEL */}
          <ul
            className="absolute left-0 bg-gray-100 shadow p-2 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150"
          >
            <li>
              <a>Subitem 1</a>
            </li>
            {/* SECOND LEVEL */}
            <li className="relative group/sub">
              <a>Subitem 2</a>

              <ul
                className="absolute left-full top-0 bg-gray-100 shadow p-2 w-52 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-150"
              >
                <li>
                  <Link to="/deep-item-1">Deep Item 1</Link>
                </li>
                <li>
                  <Link to="/deep-item-2">Deep Item 2</Link>
                </li>
                <li>
                  <Link to="/deep-item-3">Deep Item 3</Link>
                </li>
                <li>
                  <Link to="/deep-item-4">Deep Item 4</Link>
                </li>
              </ul>
            </li>

            {/* SECOND LEVEL */}
            <li className="relative group/sub">
              <a>Subitem 3</a>

              <ul
                className=" absolute left-full top-0 bg-gray-100 shadow p-2 w-52 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-150"
              >
                <li>
                  <Link to="/deep-item-1">Deep Item 1</Link>
                </li>
                <li>
                  <Link to="/deep-item-2">Deep Item 2</Link>
                </li>
                <li>
                  <Link to="/deep-item-3">Deep Item 3</Link>
                </li>
                <li>
                  <Link to="/deep-item-4">Deep Item 4</Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </li>

      <li>
        <a>Item 3</a>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <FiMenu className="text-2xl" />
          </div>

          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navItems}
          </ul>
        </div>

        <a className="btn btn-ghost text-xl">Library Shop</a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{navItems}</ul>
      </div>

      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </div>
  );
};

export default Navbar;
