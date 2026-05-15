import React, { useState, useMemo, useRef } from 'react';
import { Button, DatePicker, Space } from 'antd';
import moment, { Moment } from 'moment';

interface ScheduleSectionProps {
  startDate?: string;
  endDate?: string;
  onUpdate: (data: { start_date: string; end_date: string }) => void;
}

const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  onUpdate,
  startDate = '',
  endDate = '',
}) => {
  // Store the initial values in refs so they remain unchanged.
  const initialStartRef = useRef<Moment | null>(startDate ? moment(startDate) : null);
  const initialEndRef = useRef<Moment | null>(endDate ? moment(endDate) : null);

  const [start, setStart] = useState<Moment | null>(initialStartRef.current);
  const [end, setEnd] = useState<Moment | null>(initialEndRef.current);

  // Determine if there has been any change compared to the initial values.
  const isDisabled = useMemo(() => {
    let startEqual = false;
    let endEqual = false;

    if (initialStartRef.current === null && start === null) {
      startEqual = true;
    } else if (initialStartRef.current && start && start.isSame(initialStartRef.current)) {
      startEqual = true;
    }

    if (initialEndRef.current === null && end === null) {
      endEqual = true;
    } else if (initialEndRef.current && end && end.isSame(initialEndRef.current)) {
      endEqual = true;
    }

    return startEqual && endEqual;
  }, [start, end]);

  const handleUpdate = () => {
    if (start && end) {
      onUpdate({
        start_date: start.toISOString(),
        end_date: end.toISOString(),
      });
    }
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Schedule</h2>
      <Space direction="vertical" size={12} className="w-full">
        <DatePicker
          showTime
          value={start}
          onChange={(value) => setStart(value)}
          format="YYYY-MM-DD HH:mm"
          className="w-full"
          placeholder="Select start datetime"
        />
        <DatePicker
          showTime
          value={end}
          onChange={(value) => setEnd(value)}
          format="YYYY-MM-DD HH:mm"
          className="w-full"
          placeholder="Select end datetime"
        />
      </Space>
      <Button
        className="mt-4"
        type="primary"
        onClick={handleUpdate}
        disabled={isDisabled}
      >
        Update Schedule
      </Button>
    </div>
  );
};

export default ScheduleSection;
