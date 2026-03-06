import React from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

interface HeaderProps {
  title: string;
  LeftIcon?: string;
  RightIcon?: string;
  onLeftClick?: () => void;
  onRightClick?: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  LeftIcon,
  RightIcon,
  onLeftClick,
  onRightClick,
  className = '',
}) => {
  return (
    <header className={`header-z ${className}`}>
      <div className="header-action left" onClick={onLeftClick}>
        {LeftIcon && <SvgIcn Name={LeftIcon} className="icon-z" />}
      </div>

      <div className="header-title">{title}</div>

      <div className="header-action right" onClick={onRightClick}>
        {RightIcon && <SvgIcn Name={RightIcon} className="icon-z" />}
      </div>
    </header>
  );
};

export default Header;
