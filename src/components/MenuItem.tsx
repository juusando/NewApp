import React from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/app.scss';

interface MenuItemProps {
  icon: string;
  label: string;
  onClick?: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, label, onClick }) => {
  return (
    <div className="menu-item" onClick={onClick}>
      <div className="item-left">
        <SvgIcn Name={icon} className="item-icon" />
        <span>{label}</span>
      </div>
      <SvgIcn Name="small_arrow" className="arrow-icon" />
    </div>
  );
};

export default MenuItem;
