// src/components/Sidebar.jsx

import { Link, useLocation } from 'react-router-dom'
import {
  FaHome,
  FaUsers,
  FaChartBar,
  FaCog,
} from 'react-icons/fa'

function Sidebar() {
  const location = useLocation()

  const menus = [
    {
      name: 'Dashboard',
      path: '/',
      icon: <FaHome />,
    },
    {
      name: 'Users',
      path: '/users',
      icon: <FaUsers />,
    },
    {
      name: 'Analytics',
      path: '/analytics',
      icon: <FaChartBar />,
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: <FaCog />,
    },
  ]

  return (
    <div className="sidebar">
      <h2 className="logo">AdminPanel</h2>

      <div className="menu-list">
        {menus.map((menu) => (
          <Link
            key={menu.name}
            to={menu.path}
            className={`menu-item ${
              location.pathname === menu.path ? 'active' : ''
            }`}
          >
            {menu.icon}
            <span>{menu.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Sidebar