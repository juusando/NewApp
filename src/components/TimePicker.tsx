import React, { useMemo } from 'react';
import Picker, { type PickerValue } from 'react-mobile-picker';

import '../styles/components.scss';

type TimePickerProps = {
  value: string;
  onChange: (val: string) => void;
  hourFormat?: '24' | '12';
};

const clampTimePart = (val: string, max: number, padTo: number) => {
  const n = Number(val);
  if (Number.isNaN(n) || n < 0) return ''.padStart(padTo, '0');
  if (n > max) return String(max).padStart(padTo, '0');
  return String(n).padStart(padTo, '0');
};

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange, hourFormat = '24' }) => {
  const [rawHour, rawMinute] = (value || '07:00').split(':');
  const hour = clampTimePart(rawHour ?? '7', hourFormat === '24' ? 23 : 12, 2);
  const minute = clampTimePart(rawMinute ?? '0', 59, 2);

  const hours = useMemo(() => {
    if (hourFormat === '24') {
      return Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
    }
    return Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
  }, [hourFormat]);

  const minutes = useMemo(
    () => Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')),
    []
  );

  const pickerValue: PickerValue = { hour, minute };

  const handleChange = (next: PickerValue) => {
    const nextHour = String(next.hour ?? hour).padStart(2, '0');
    const nextMinute = String(next.minute ?? minute).padStart(2, '0');
    onChange(`${nextHour}:${nextMinute}`);
  };

  return (
    <div className="time-picker">
      <div className="time-picker-rail" />
      <Picker
        className="time-picker-inner"
        value={pickerValue}
        onChange={handleChange}
        height={200}
        itemHeight={40}
        wheelMode="natural"
      >
        <Picker.Column name="hour">
          {hours.map((h) => (
            <Picker.Item key={h} value={h}>
              {({ selected }) => (
                <div className={`time-picker-item${selected ? ' selected' : ''}`}>{h}</div>
              )}
            </Picker.Item>
          ))}
        </Picker.Column>

        <div className="time-picker-separator">:</div>

        <Picker.Column name="minute">
          {minutes.map((m) => (
            <Picker.Item key={m} value={m}>
              {({ selected }) => (
                <div className={`time-picker-item${selected ? ' selected' : ''}`}>{m}</div>
              )}
            </Picker.Item>
          ))}
        </Picker.Column>
      </Picker>
    </div>
  );
};

export default TimePicker;
