
import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiHeart,
  FiCalendar,
  FiFileText,
  FiActivity,
  FiUser,
  FiLogOut
} from 'react-icons/fi';

function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiGrid /> },
    { name: 'My Pets', path: '/pets', icon: <FiHeart /> },
    { name: 'Appointments', path: '/appointments', icon: <FiCalendar /> },
    { name: 'Prescriptions', path: '/prescriptions', icon: <FiFileText /> },
    { name: 'Medical History', path: '/medical-history', icon: <FiActivity /> },
    { name: 'My Profile', path: '/profile', icon: <FiUser /> }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <FiHeart />
        <span>PetCare</span>
      </div>

      <p className="menu-heading">MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button className="logout-button">
          <FiLogOut />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
