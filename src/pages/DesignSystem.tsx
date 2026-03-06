import React from 'react';

import Buttonz from '../components/Buttonz';
import CheckButton from '../components/CheckButton';
import Header from '../components/Header';
import Inputz from '../components/Inputz';
import Switchz from '../components/Switchz';
import '../styles/app.scss';
import '../styles/components.scss';

const DesignSystem: React.FC = () => {
  const [checked1, setChecked1] = React.useState(false);
  return (
    <div className="page-container">
      <div className="content">
        <div className="ds-card">
          <h2>HEADERZ</h2>
          <Header title="Page Title" LeftIcon="back" RightIcon="setting" />
          <Header title="Centered Title" LeftIcon="back" />
          <Header title="No Icons" />
        </div>

        <div className="ds-card">
          <h2>BUTTONZ</h2>
          <Buttonz LeftIcon="add" RightIcon="cal">
            Add Item
          </Buttonz>
          <Buttonz LeftIcon="add">Add Item</Buttonz>
          <Buttonz RightIcon="cal">Add Item</Buttonz>
          <Buttonz className="lined">Add Item</Buttonz>
        </div>

        <div className="ds-card">
          <h2>INPUTZ</h2>
          <Inputz label="Username" LeftIcon="user" placeholder="Enter username" />
          <Inputz label="Password" LeftIcon="lock" type="password" toggleVisibility />
          <Inputz label="Password" type="text" toggleVisibility />
        </div>

        <div className="ds-card">
          <h2>SWITCHZ</h2>
          <Switchz mode="theme" label="Dark Mode" />
        </div>

        <div className="ds-card">
          <h2>CHECK BUTTON</h2>
          <div className="row-12">
            <CheckButton checked={checked1} onChange={setChecked1} />
          </div>
        </div>
      </div>
    </div>
  );
};
export default DesignSystem;
