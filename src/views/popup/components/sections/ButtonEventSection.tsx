import React, { useState } from 'react';
import { Button, Input, Select, message } from 'antd';
const { TextArea } = Input;

interface ButtonEventSectionProps {
  onUpdate: (data: any) => void;
  button_event_type?: 'click' | 'reward' | null;
  button_url?: string | null;
  button_metadata?: object | null;
}

const ButtonEventSection: React.FC<ButtonEventSectionProps> = ({
  onUpdate,
  button_event_type = 'click',
  button_url = '',
  button_metadata = {},
}) => {
  const [eventType, setEventType] = useState<'click' | 'reward'>(
    button_event_type ?? 'click'
  );
  const [url, setUrl] = useState(button_url ?? '');
  const [metadata, setMetadata] = useState(
    JSON.stringify(button_metadata ?? {}, null, 2)
  );

  const handleUpdate = () => {
    try {
      const parsedMetadata = metadata ? JSON.parse(metadata) : {};
      const payload: any = {
        button_event_type: eventType,
        button_metadata: parsedMetadata,
      };

      if (eventType === 'click') {
        payload.button_action = 'open_url';
        payload.button_url = url;
      }

      onUpdate(payload);
    } catch (err) {
      message.error('Invalid JSON in metadata');
    }
  };

  return (
    <div>
      <h2 className='text-lg font-bold mb-2'>Button Event</h2>

      <div className='mb-4'>
        <label className='block font-medium mb-1'>Event Type</label>
        <Select
          value={eventType}
          onChange={(val) => setEventType(val as 'click' | 'reward')}
          style={{ width: '100%' }}
          options={[
            { value: 'click', label: 'Click' },
            { value: 'reward', label: 'Reward' },
          ]}
        />
      </div>

      {eventType === 'click' && (
        <div className='mb-4'>
          <label className='block font-medium mb-1'>Button URL</label>
          <Input
            placeholder='https://example.com'
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
      )}

      <div className='mb-4'>
        <label className='block font-medium mb-1'>Button Metadata (JSON)</label>
        <TextArea
          rows={4}
          value={metadata}
          onChange={(e) => setMetadata(e.target.value)}
          placeholder='e.g. {"key": "value"}'
        />
      </div>

      <Button
        type='primary'
        onClick={handleUpdate}
      >
        Update Button Event
      </Button>
    </div>
  );
};

export default ButtonEventSection;
