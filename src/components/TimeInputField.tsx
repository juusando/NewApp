import React from 'react';

import TimePicker from './TimePicker';

import './../styles/components.scss';

interface TimeInputFieldProps {

  value: string;
  onChange: (time: string) => void;
}

const TimeInputField: React.FC<TimeInputFieldProps> = ({ value, onChange }) => {
  return (
    <>
      <TimePicker value={value} onChange={onChange} />
    </>
  );
};

export default TimeInputField;
