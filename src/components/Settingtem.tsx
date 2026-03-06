import React from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/app.scss';

interface SettingtemProps {
  icon: string;
  label: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

const Settingtem: React.FC<SettingtemProps> = ({ icon, label, onClick, children }) => {
  return (
    <div className={`setting-item${onClick ? '' : ' disabled'}`} onClick={onClick}>
      <div className="item-left">
        <SvgIcn Name={icon} className="item-icon" />
        <span>{label}</span>
      </div>
      {onClick && <SvgIcn Name="small_arrow" className="arrow-icon" />}
      {children}
    </div>
  );
};

export default Settingtem;
