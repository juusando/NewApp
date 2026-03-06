import React from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import '../styles/main.scss';
import Settingtem from '../components/Settingtem';
import Switchz from '../components/Switchz';

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Header
        title="Settings"
        LeftIcon="back"
        onLeftClick={() => navigate(-1)}
        RightIcon="zilapp_line"
        onRightClick={() => navigate('/about')}
      />
      <div className="content">
        <div className="about-menu">
          <Settingtem icon="" label="Dark Mode">
            <Switchz mode="theme" />
          </Settingtem>

          <Settingtem icon="project" label="About APPZ" />
          <Settingtem
            icon=""
            label="About APPZ"
            // onClick={() => navigate('/other-apps')}
          >
            <div className="item-right">
              <span>Version 1.0.0</span>
            </div>
          </Settingtem>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
