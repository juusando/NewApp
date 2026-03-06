import React, { useState } from 'react';
import '../styles/components.scss';

type Props = {
  checked?: boolean;
  onChange?: (v: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  mode?: 'default' | 'theme';
};

const Switchz: React.FC<Props> = ({
  checked,
  onChange,
  label,
  disabled,
  className = '',
  mode = 'default',
}) => {
  const [isOn, setIsOn] = useState<boolean>(() => {
    if (mode === 'theme' && typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }
    return !!checked;
  });

  if (mode !== 'theme' && checked !== undefined && isOn !== checked) {
    setIsOn(checked);
  }

  const applyTheme = (v: boolean) => {
    const next = v ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (document.body) document.body.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const handleClick = () => {
    if (disabled) return;
    if (mode === 'theme') {
      const v = !isOn;
      applyTheme(v);
      setIsOn(v);
      if (onChange) onChange(v);
    } else {
      const v = !isOn;
      setIsOn(v);
      if (onChange) onChange(v);
    }
  };
  return (
    <div className={`switch-wrap ${className}`}>
      {label && <span className="switch-label">{label}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        aria-label={label}
        disabled={disabled}
        className={`switch-z${isOn ? ' on' : ''}${disabled ? ' disabled' : ''}`}
        onClick={handleClick}
      >
        <span className="track" />
        <span className="thumb" />
      </button>
    </div>
  );
};

export default Switchz;
