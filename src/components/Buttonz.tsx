import React from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

interface ButtonzProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  LeftIcon?: string;
  RightIcon?: string;
  oclick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Buttonz: React.FC<ButtonzProps> = ({
  children,
  LeftIcon,
  RightIcon,
  className = '',
  oclick,
  ...props
}) => {
  return (
    <button className={`btn-z ${className}`} onClick={oclick} {...props}>
      {LeftIcon && <SvgIcn Name={LeftIcon} className="icon-z" />}
 {children} 
      {RightIcon && <SvgIcn Name={RightIcon} className="icon-z" />}
    </button>
  );
};

export default Buttonz;
