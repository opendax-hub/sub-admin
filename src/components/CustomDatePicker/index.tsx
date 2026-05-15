import React, { useState, useCallback, useMemo } from 'react';
import { DatePicker, Tag } from 'antd';
import moment from 'moment';
import Style from './style';
import { BiPen } from 'react-icons/bi';
import { differenceInDays, subDays } from 'date-fns';

interface IDatePickerProps {
  handleTimeChange: (record: any, field: string, date: moment.Moment) => void;
  record: any;
  text: string;
}

const CustomDatePicker: React.FC<IDatePickerProps> = ({
  handleTimeChange,
  record,
  text,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const currentDate = useMemo(() => new Date(), []); 
  const distributionDate = useMemo(() => new Date(text), [text]); 

  const handleDateChange = useCallback(
    (date: moment.Moment | null) => {
      setOpen(false);
      if (date) {
        handleTimeChange(record, 'distributionAt', date);
      }
    },
    [handleTimeChange, record]
  );

  const handleOpenChange = useCallback((open: boolean) => {
    setOpen(open);
  }, []);

  return (
    <Style>
      <div
        className='d-flex items-center gap-2 p-2 cursor-pointer'
        onClick={() => setOpen(!open)}
      >
        {distributionDate >= subDays(currentDate, 4) ? (
          <div className=''>
            {differenceInDays(distributionDate, currentDate) == 0 ? (
              <Tag
                color='orange'
                className='w-100 d-flex items-center justify-center'
              >
                Last Day <BiPen />
              </Tag>
            ) : (
              <Tag
                color='green'
                className='w-100 d-flex items-center justify-center'
              >
                {differenceInDays(distributionDate, currentDate)} Day <BiPen />
              </Tag>
            )}
          </div>
        ) : (
          <Tag color='red' className='w-100 d-flex items-center justify-center'  >
            End <BiPen />
          </Tag>
        )}
      </div>
      <DatePicker
        className='datePicker'
        showTime
        open={open}
        onOpenChange={handleOpenChange}
        value={moment(text)}
        format='HH:mm:ss DD-MM-YYYY'
        onChange={handleDateChange}
      />
    </Style>
  );
};

export default React.memo(CustomDatePicker);
