import {
  InfoCircleOutlined,
  MailOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Button,
  Input,
  InputRef,
  Select,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import React, { memo, useCallback, useState } from 'react';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const EmailTagInput: React.FC<{
  emails: string[];
  onChange: (emails: string[]) => void;
}> = memo(({ emails, onChange }) => {
  const [inputVisible, setInputVisible] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const inputRef = React.useRef<InputRef>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    if (
      inputValue &&
      !emails.includes(inputValue) &&
      inputValue.includes('@')
    ) {
      onChange([...emails, inputValue]);
    }
    setInputVisible(false);
    setInputValue('');
  };

  const handleTagClose = useCallback(
    (removedTag: string) => {
      onChange(emails.filter((tag) => tag !== removedTag));
    },
    [emails, onChange]
  );

  // Focus on input when it becomes visible
  React.useEffect(() => {
    if (inputVisible) {
      inputRef.current?.focus();
    }
  }, [inputVisible]);

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap' }}>
        {emails.length === 0 && (
          <Text type='secondary' style={{ fontStyle: 'italic' }}>
            No emails excluded
          </Text>
        )}

        {emails.map((email) => (
          <Tag
            closable
            onClose={() => handleTagClose(email)}
            key={email}
            style={{ marginBottom: 8, marginRight: 8 }}
            color='blue'
          >
            <MailOutlined style={{ marginRight: 4 }} />
            {email}
          </Tag>
        ))}
      </div>

      {inputVisible ? (
        <Input
          ref={inputRef}
          type='email'
          size='small'
          style={{ width: 240 }}
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputConfirm}
          onPressEnter={handleInputConfirm}
          placeholder='Enter email address and press Enter'
          suffix={
            <Tooltip title='Enter valid email to exclude'>
              <InfoCircleOutlined style={{ color: 'rgba(0,0,0,.45)' }} />
            </Tooltip>
          }
        />
      ) : (
        <Button
          size='small'
          type='dashed'
          onClick={() => setInputVisible(true)}
          icon={<PlusOutlined />}
        >
          Add Excluded Email
        </Button>
      )}
    </div>
  );
});

export default EmailTagInput;
