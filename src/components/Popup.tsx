import React, { useState } from 'react';

import Buttonz from './Buttonz';
import SvgIcn from '../components/IconCompo';
import '../styles/components.scss';

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  text: string;
  iconName: string;
  buttonText: string;
  onButtonClick: () => void;
}

const Popup: React.FC<PopupProps> = ({
  isOpen,
  onClose,
  title,
  text,
  iconName,
  buttonText,
  onButtonClick,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);

  if (isOpen && !shouldRender) {
    setShouldRender(true);
  }

  const handleAnimationEnd = () => {
    if (!isOpen) setShouldRender(false);
  };

  if (!shouldRender) return null;

  return (
    <div
      className={`popup-overlay ${isOpen ? 'open' : 'close'}`}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={`popup-container ${isOpen ? 'open' : 'close'}`}>
        <button className="close-btn" onClick={onClose}>
          <SvgIcn Name="close" />
        </button>
        <h3 className="popup-title">{title}</h3>

        <div className="popup-icon-wrapper">
          <SvgIcn Name={iconName} className="popup-main-icon" />
        </div>

        <p className="popup-text">{text}</p>

        <Buttonz onClick={onButtonClick} className="popup-action-btn lined">
          {buttonText}
        </Buttonz>
      </div>
    </div>
  );
};

export default Popup;
