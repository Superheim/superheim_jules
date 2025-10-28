import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" exact activeClassName="active">
        Dashboard
      </NavLink>
      {/* Add other navigation links here */}
    </nav>
  );
};

export default BottomNav;
