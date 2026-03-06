import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Buttonz from '../components/Buttonz';
import Header from '../components/Header';
import SvgIcn from '../components/IconCompo';
import Popup from '../components/Popup';
import '../styles/app.scss';

const AboutZilapp: React.FC = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="page-container">
      <Header title="" LeftIcon="back" onLeftClick={() => navigate(-1)} />
      <div className="content">
        <SvgIcn Name="zilapp_logo" className="zilapp-logo" />
        <div className="about-hero">
          <div className="about-content">
            <h1>About ZILAPP Team</h1>
            We're UX/UI design specialists in Tokyo with expertise in user research, interface
            design, and product strategy. Beyond ZILAPP, we partner with startups and companies
            worldwide as their design experts.
            <br />
            <br />
            From discovery to delivery, we solve complex design challenges with research-driven
            insights and beautiful, user-centered execution.
            <Buttonz
              onClick={() =>
                (window.location.href =
                  'mailto:info@zilapp.com?subject=Contact%20from%20ZILAPP%20About%20Page')
              }
              RightIcon="mail"
            >
              Contact Us
            </Buttonz>
            <Buttonz
              onClick={() =>
                (window.location.href =
                  'mailto:info@zilapp.com?subject=Contact%20from%20ZILAPP%20About%20Page')
              }
              RightIcon="mail"
              className="lined"
            >
              Contact Us
            </Buttonz>
          </div>
        </div>
      </div>
      <Popup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        title="Contact Us"
        text="Thank you for your interest! Our team will get back to you shortly."
        iconName="tip01"
        buttonText="Okay, Got it"
        onButtonClick={() => setShowPopup(false)}
      />
    </div>
  );
};

export default AboutZilapp;
