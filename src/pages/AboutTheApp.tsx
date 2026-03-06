import React from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import '../styles/app.scss';
import SvgIcn from '../components/IconCompo';

const AboutTheApp: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Header title="" LeftIcon="back" onLeftClick={() => navigate(-1)} />

      <div className="content">
        <SvgIcn Name="qibla_logo" className="zilapp-logo" />

        <div className="about-hero">
          <div className="about-content">
            <h1>About APPZ</h1>
            ZILAPP is a forward-thinking mobile application development company dedicated to
            crafting intuitive and powerful digital experiences. <br />
            Our team combines cutting-edge technology with elegant design to build apps that users
            love. <br />
            Whether it's productivity tools or lifestyle solutions, we strive to make technology
            seamless and accessible for everyone.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTheApp;
