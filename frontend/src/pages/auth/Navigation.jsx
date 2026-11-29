
import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart,
} from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useSelector, useDispatch } from "react-redux";
import { useLoginMutation} from "../../redux/api/usersApiSlice";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";


const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);

  const [dropDownOpen, setDropDownOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  

  const toggleDropdown = () => {
    setDropDownOpen((prev) => !prev);
  };

  const toggleSidebar = () => {
    setShowSidebar((prev) => !prev);
  };

  const closeSidebar = () => {
    setShowSidebar(false);
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      setDropDownOpen(false);
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  const closeDropdown = () => {
    setDropDownOpen(false);
  };

  return (
    <div
      style={{ zIndex: 999 }}
      className={`${
        showSidebar ? "hidden" : "flex"
      } xl:flex lg:flex md:hidden sm:hidden flex-col justify-between p-4 text-white bg-black w-[4%] hover:w-[15%] h-[100vh] fixed transition-all duration-300`}
      id="navigation-container"
    >
      {/* Navigation Links */}
      <div className="flex flex-col justify-center space-y-4">
        <Link
          to="/"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineHome size={26} className="mr-2 mt-[3rem] shrink-0" />
          <span className="hidden nav-item-name mt-[3rem]">HOME</span>
        </Link>

        <Link
          to="/shop"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineShopping size={26} className="mr-2 mt-[3rem] shrink-0" />
          <span className="hidden nav-item-name mt-[3rem]">SHOP</span>
        </Link>

        <Link
          to="/cart"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <AiOutlineShoppingCart size={26} className="mr-2 mt-[3rem] shrink-0" />
          <span className="hidden nav-item-name mt-[3rem]">CART</span>
        </Link>

        <Link
          to="/favorite"
          className="flex items-center transition-transform transform hover:translate-x-2"
        >
          <FaHeart size={26} className="mr-2 mt-[3rem] shrink-0" />
          <span className="hidden nav-item-name mt-[3rem]">
            FAVORITE
          </span>
        </Link>
      </div>

      {/* User Dropdown */}
      {userInfo && (
        <div className="relative mt-auto mb-4">
          <button
            onClick={toggleDropdown}
            className="flex items-center justify-between w-full text-white focus:outline-none hover:text-gray-300 transition-colors"
          >
            <span className="hidden nav-item-name font-semibold">
              {userInfo.username}
            </span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 ml-1 transition-transform duration-300 ${
                dropDownOpen ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {dropDownOpen && (
            <div
             className="dropdown-menu"
            >
              <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                <p className="text-sm font-semibold text-gray-900">
                  {userInfo.username}
                </p>
                <p className="text-xs text-gray-500">
                  {userInfo.isAdmin ? "Administrator" : "User Account"}
                </p>
              </div>

              {userInfo.isAdmin && (
                <>
                  <Link
                    to="/admin/dashboard"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/admin/productlist"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Products
                  </Link>

                  <Link
                    to="/admin/categorylist"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Categories
                  </Link>

                  <Link
                    to="/admin/orderlist"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Orders
                  </Link>

                  <Link
                    to="/admin/userlist"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Users
                  </Link>

                  <Link
                    to="/admin/profile"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={logoutHandler}
                    className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-200"
                  >
                    Logout
                  </button>
                </>
              )}

              {!userInfo.isAdmin && (
                <>
                  <Link
                    to="/profile"
                    onClick={closeDropdown}
                    className="block px-4 py-3 text-sm hover:bg-gray-100 transition-colors"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={logoutHandler}
                    className="block w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-200"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Login / Register */}
      {!userInfo && (
        <ul className="mt-auto mb-4">
          <li>
            <Link
              to="/login"
              className="flex items-center transition-transform transform hover:translate-x-2"
            >
              <AiOutlineLogin size={26} className="mr-2 mt-[3rem] shrink-0" />
              <span className="hidden nav-item-name mt-[3rem]">
                LOGIN
              </span>
            </Link>
          </li>

          <li>
            <Link
              to="/register"
              className="flex items-center transition-transform transform hover:translate-x-2"
            >
              <AiOutlineUserAdd size={26} className="mr-2 mt-[3rem] shrink-0" />
              <span className="hidden nav-item-name mt-[3rem]">
                REGISTER
              </span>
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Navigation;
