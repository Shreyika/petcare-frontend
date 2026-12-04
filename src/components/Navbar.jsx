
import { useEffect, useState } from 'react';
import { FiBell, FiSearch } from 'react-icons/fi';

function Navbar() {
  const [ownerName, setOwnerName] = useState(() => {
    const savedProfile = localStorage.getItem('ownerProfile');

    if (savedProfile) {
      return JSON.parse(savedProfile).name || 'Pet Owner';
    }

    return 'Shreya';
  });

  // Listen for profile updates within the application
  useEffect(() => {
    const updateOwnerName = () => {
      const savedProfile = localStorage.getItem('ownerProfile');
      const profile = savedProfile ? JSON.parse(savedProfile) : null;

      setOwnerName(profile?.name || 'Pet Owner');
    };

    window.addEventListener('profileUpdated', updateOwnerName);

    return () => {
      window.removeEventListener('profileUpdated', updateOwnerName);
    };
  }, []);

  return (
    <header className="navbar">
      <div>
        <h2>Pet Owner Portal</h2>
        <p>Manage your pets' health and care.</p>
      </div>

      <div className="navbar-right">
        <button className="icon-button">
          <FiSearch />
        </button>

        <button className="icon-button">
          <FiBell />
        </button>

        <div className="user-info">
          <div className="user-avatar">
            {ownerName.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{ownerName}</strong>
            <small>Pet Owner</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
