import React from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

type CheckButtonProps = {
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  className?: string;
};

const CheckButton: React.FC<CheckButtonProps> = ({
  checked,
  onChange,
  disabled,
  className = '',
}) => {
  const toggle = () => {
    if (disabled) return;
    onChange(!checked);
  };
  return (
    <button
      type="button"
      aria-pressed={checked}
      disabled={disabled}
      className={`checkz-btn${checked ? ' on' : ''}${disabled ? ' disabled' : ''} ${className}`.trim()}
      onClick={toggle}
    >
      <SvgIcn Name="ok" className="checkz-icn" />
    </button>
  );
};

export default CheckButton;
