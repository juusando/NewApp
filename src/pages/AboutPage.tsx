import React from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import SvgIcn from '../components/IconCompo';
import MenuItem from '../components/MenuItem';
import '../styles/app.scss';

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Header title="About" LeftIcon="back" onLeftClick={() => navigate(-1)} />
      <div className="content">
        <SvgIcn Name="qibla_logo" className="zilapp-logo" />

        <div className="about-menu">
          <MenuItem
            icon="qibla_line"
            label="About APPZ"
            onClick={() => navigate('/about-the-app')}
          />
          <MenuItem icon="help" label="Quick Tips" onClick={() => navigate('/quick-tips')} />
          <MenuItem
            icon="fav"
            label="Rate us"
            onClick={() => {
              const isAndroid = /Android/i.test(navigator.userAgent);
              if (isAndroid) {
                window.location.href =
                  'https://play.google.com/store/apps/details?id=com.zilapp.app';
              } else {
                window.location.href = 'https://apps.apple.com/app/id123456789';
              }
            }}
          />
        </div>

        <div className="about-menu">
          <MenuItem
            icon="zilapp_line"
            label="About ZILAPP"
            onClick={() => navigate('/about-zilapp')}
          />
          <MenuItem
            icon="services"
            label="Our Other Apps"
            onClick={() =>
              navigate('/browser', {
                state: {
                  url: 'https://zilapp.com/apps',
                  title: 'Zilapp Apps',
                  options: { toolbar: true, backgroundColor: '#ffffff' },
                },
              })
            }
          />
          <MenuItem
            icon="mail"
            label="Contact Us"
            onClick={() =>
              navigate('/browser', {
                state: {
                  url: 'http://zilapp.com/contact-',
                  title: 'Contact Us',
                  options: { toolbar: true, backgroundColor: '#ffffff' },
                },
              })
            }
          />
        </div>

        <div className="about-menu">
          <MenuItem icon="edit" label="Design System" onClick={() => navigate('/design-system')} />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
