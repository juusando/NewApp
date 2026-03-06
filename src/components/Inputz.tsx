import React, { useMemo, useState, forwardRef } from 'react';

import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

interface InputzProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  LeftIcon?: string;
  RightIcon?: string;
  RightIconOn?: string;
  RightIconOff?: string;
  onRightIconClick?: () => void;
  toggleVisibility?: boolean;
  RightIconClassName?: string;
  RightCount?: number;
}

const Inputz = forwardRef<HTMLInputElement, InputzProps>(
  (
    {
      label,
      LeftIcon,
      RightIcon,
      RightIconOn,
      RightIconOff,
      onRightIconClick,
      toggleVisibility,
      RightIconClassName = '',
      RightCount,
      type = 'text',
      className = '',
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);

    const computedType = useMemo(() => {
      if (toggleVisibility && type === 'password') {
        return visible ? 'text' : 'password';
      }
      return type;
    }, [toggleVisibility, type, visible]);

    const rightIconName = useMemo(() => {
      if (toggleVisibility && type === 'password') {
        if (visible) return RightIconOn || 'eye_on';
        return RightIconOff || 'eye_off';
      }
      return RightIcon;
    }, [toggleVisibility, type, visible, RightIcon, RightIconOn, RightIconOff]);

    const handleRightClick = () => {
      if (toggleVisibility && type === 'password') {
        setVisible((v) => !v);
        return;
      }
      onRightIconClick?.();
    };

    return (
      <div className={`input-z ${className}`}>
        {label && <label className="label-z">{label}</label>}
        <div className="input-wrap">
          {LeftIcon && <SvgIcn Name={LeftIcon} className="icon-z" />}
          <input {...props} ref={ref} type={computedType} className="field-z" />
          {rightIconName && (
            <button
              type="button"
              className={`icon-btn ${RightIconClassName}`}
              onClick={handleRightClick}
            >
              <SvgIcn Name={rightIconName} className="icon-z" />
            </button>
          )}
          {typeof RightCount === 'number' && <span className="count-z">{RightCount}</span>}
        </div>
      </div>
    );
  }
);

export default Inputz;
