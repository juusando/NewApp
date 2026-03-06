import React from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import SvgIcn from '../components/IconCompo';
import '../styles/app.scss';

const QuickTips: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Header title="Quick Tips" LeftIcon="back" onLeftClick={() => navigate(-1)} />
      <div className="content">
        <div className="about-hero tips">
          <SvgIcn Name="tip01" className="tip-img" />
          <div className="about-content">
            <h1>About ZILAPP Team</h1>
            ZILAPP is a forward-thinking mobile application development company dedicated to
            crafting intuitive and powerful digital experiences.
          </div>
        </div>

        <div className="about-hero tips">
          <SvgIcn Name="tip01" className="tip-img" />
          <div className="about-content">
            <h1>About ZILAPP Team</h1>
            ZILAPP is a forward-thinking mobile application development company dedicated to
            crafting intuitive and powerful digital experiences.
          </div>
        </div>

        <div className="about-hero tips">
          <SvgIcn Name="tip01" className="tip-img" />
          <div className="about-content">
            <h1>About ZILAPP Team</h1>
            ZILAPP is a forward-thinking mobile application development company dedicated to
            crafting intuitive and powerful digital experiences.
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickTips;
