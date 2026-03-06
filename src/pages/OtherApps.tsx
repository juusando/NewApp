import React from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import '../styles/app.scss';
import SvgIcn from '../components/IconCompo';

const OtherApps: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Header title="Our Other Apps" LeftIcon="back" onLeftClick={() => navigate(-1)} />

      <div className="content">
        <div className="about-hero">
          <SvgIcn Name="services" className="zilapp-logo" />
          <div className="about-content">
            <h1>Explore More from ZILAPP</h1>
            Discover productivity and lifestyle apps crafted for seamless experiences.
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherApps;
