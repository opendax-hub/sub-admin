import React from 'react';
import { PushActiviyLog } from './activities';

const PushHistoryScreen = () => {
  return (
    <div className='p-2' style={{ border: '1px solid black' }}>
      <PushActiviyLog />
    </div>
  );
};

export default React.memo(PushHistoryScreen);
