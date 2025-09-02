import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-gray-100 shadow-md">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo and College Name */}
                <div className="flex items-center space-x-3">
                    <img src="public/college_logo.png" alt="College Logo" className="h-10 w-10 object-contain" />
                    <span className="text-xl font-bold text-gray-800">Aditya College of Engineering</span>
                </div>

                {/* Navigation Links */}
                <ul className="flex space-x-6">
                    <li>
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600 pb-1'
                                    : 'text-gray-700 hover:text-blue-600'
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/sessions"
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600 pb-1'
                                    : 'text-gray-700 hover:text-blue-600'
                            }
                        >
                            Sessions
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/testcases"
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600 pb-1'
                                    : 'text-gray-700 hover:text-blue-600'
                            }
                        >
                            Test Cases
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/profile"
                            className={({ isActive }) =>
                                isActive
                                    ? 'text-blue-600 font-semibold border-b-2 border-blue-600 pb-1'
                                    : 'text-gray-700 hover:text-blue-600'
                            }
                        >
                            Profile
                        </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;