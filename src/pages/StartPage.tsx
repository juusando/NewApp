import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Buttonz from '../components/Buttonz';
import Header from '../components/Header';
import Popup from '../components/Popup';
import { useLocalNotifications } from '../hooks/useLocalNotifications';
import '../styles/app.scss';

const StartPage: React.FC = () => {
  const navigate = useNavigate();
  const { scheduleIn } = useLocalNotifications();
  const [showTestPopup, setShowTestPopup] = useState(false);

  const handleTestNotification = async () => {
    await scheduleIn(1, {
      title: 'Test notification',
      body: 'This is a test notification from ZILPP.',
    });
  };

  return (
    <div className="page-container">
      <Header
        title="ZILPP"
        LeftIcon="setting"
        onLeftClick={() => navigate('/settings')}
      />
      <div className="content">
        <h1 className="welcome-title">Welcome To ZILPP!</h1>
        <div className="start-page-test-buttons">
          <Buttonz
            type="button"
            className="lined"
            onClick={handleTestNotification}
          >
            Test notification
          </Buttonz>
          <Buttonz
            type="button"
            className="lined"
            onClick={() => setShowTestPopup(true)}
          >
            Test popup
          </Buttonz>
          <Buttonz
          type="button"
          className="lined"
          onClick={() => navigate('/walkthrough')}
        >
          See walkthrough
        </Buttonz>
        </div>

      </div>
      <Popup
        isOpen={showTestPopup}
        onClose={() => setShowTestPopup(false)}
        title="Test popup"
        text="This is a test popup. It works!"
        iconName="tip01"
        buttonText="Got it"
        onButtonClick={() => setShowTestPopup(false)}
      />
    </div>
  );
};

export default StartPage;
