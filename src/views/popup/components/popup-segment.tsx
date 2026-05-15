import React, { useState } from 'react';
import { Checkbox, DatePicker, InputNumber, Select, Card, Space } from 'antd';
import { MdOutlinePeopleAlt, MdAdsClick, MdSchedule } from 'react-icons/md';

const { RangePicker } = DatePicker;

interface SegmentConfiguration {
  audience: {
    devices: { desktop: boolean; mobile: boolean };
    visitorType: { newVisitor: boolean; returningVisitor: boolean };
    schedule?: [string, string];
    urlBrowsing: string[];
  };
  userBehavior: {
    scrollType: 'percent' | 'pixel';
    scrollValue?: number;
    timeDelaySeconds?: number;
  };
  frequency: {
    stopDisplaying: 'never' | 'limited';
    stopOptions?: {
      emailOrButtonClick: boolean;
      closeOnce: boolean;
      closeNTimes: boolean;
      closeTimes?: number;
    };
  };
}

interface SegmentConfiguratorProps {
  onConfigChange?: (config: SegmentConfiguration) => void;
}

const SegmentConfigurator: React.FC<SegmentConfiguratorProps> = ({
  onConfigChange,
}) => {
  const [config, setConfig] = useState<SegmentConfiguration>({
    audience: {
      devices: { desktop: true, mobile: true },
      visitorType: { newVisitor: true, returningVisitor: true },
      urlBrowsing: [],
    },
    userBehavior: {
      scrollType: 'percent',
      scrollValue: 50,
      timeDelaySeconds: 15,
    },
    frequency: {
      stopDisplaying: 'never',
      stopOptions: {
        emailOrButtonClick: false,
        closeOnce: false,
        closeNTimes: false,
        closeTimes: 1,
      },
    },
  });

  const handleChange = (path: string[], value: any) => {
    setConfig((prev) => {
      const newConfig = { ...prev };
      let current = newConfig;
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i] as keyof typeof current] as any;
      }
      current[path[path.length - 1] as keyof typeof current] = value;
      if (onConfigChange) onConfigChange(newConfig);
      return newConfig;
    });
  };

  const { audience, frequency, userBehavior } = config;

  return (
    <Space direction='vertical' size='large' style={{ width: '100%' }}>
      <Card
        size='small'
        title={
          <div className='d-flex flex-row'>
            <MdOutlinePeopleAlt className='mr-2' size={20} />
            Audience Configuration
          </div>
        }
        bordered
      >
        {/* Visitor Devices */}
        <Card size='small'>
          <label className='mr-3'>Visitor Devices</label>
          <Checkbox
            checked={audience.devices.desktop}
            onChange={(e) =>
              handleChange(['audience', 'devices', 'desktop'], e.target.checked)
            }
          >
            Desktop
          </Checkbox>
          <Checkbox
            checked={audience.devices.mobile}
            onChange={(e) =>
              handleChange(['audience', 'devices', 'mobile'], e.target.checked)
            }
          >
            Mobile
          </Checkbox>
        </Card>

        {/* New or Returning Visitor */}
        <Card size='small'>
          <label className='mr-3'>New or Returning Visitor</label>
          <Checkbox
            checked={audience.visitorType.newVisitor}
            onChange={(e) =>
              handleChange(
                ['audience', 'visitorType', 'newVisitor'],
                e.target.checked
              )
            }
          >
            New Visitor
          </Checkbox>
          <Checkbox
            checked={audience.visitorType.returningVisitor}
            onChange={(e) =>
              handleChange(
                ['audience', 'visitorType', 'returningVisitor'],
                e.target.checked
              )
            }
          >
            Returning Visitor
          </Checkbox>
        </Card>

        {/* Schedule */}
        <Card size='small'>
          <label className='mr-3'>Schedule Date and Time</label>
          <RangePicker
            showTime
            format='YYYY-MM-DD HH:mm:ss'
            onChange={(dates, dateStrings) =>
              handleChange(
                ['audience', 'schedule'],
                dateStrings as [string, string]
              )
            }
          />
        </Card>

        {/* URL Browsing */}
        <Card size='small'>
          <label className='mr-3'>URL Browsing</label>
          {['/home', '/products', '/about-us', '/contact'].map((url) => (
            <Checkbox
              key={url}
              checked={audience.urlBrowsing.includes(url)}
              onChange={(e) =>
                handleChange(
                  ['audience', 'urlBrowsing'],
                  e.target.checked
                    ? [...audience.urlBrowsing, url]
                    : audience.urlBrowsing.filter((u) => u !== url)
                )
              }
            >
              {url}
            </Checkbox>
          ))}
        </Card>
      </Card>
      <Card
        size='small'
        title={
          <div className='d-flex flex-row'>
            <MdAdsClick className='mr-2' size={20} />
            User Behavior
          </div>
        }
        bordered
      >
        <Card size='small'>
          <label className='mr-3'>After Scrolling</label>
          <Space>
            <Select
              value={userBehavior.scrollType}
              onChange={(value) =>
                handleChange(['userBehavior', 'scrollType'], value)
              }
            >
              <Select.Option value='percent'>Percent</Select.Option>
              <Select.Option value='pixel'>Pixel</Select.Option>
            </Select>
            <InputNumber
              min={0}
              value={userBehavior.scrollValue}
              onChange={(value) =>
                handleChange(['userBehavior', 'scrollValue'], value)
              }
            />
          </Space>
        </Card>
      </Card>
      <Card
        size='small'
        title={
          <div className='d-flex flex-row'>
            <MdSchedule className='mr-2' size={20} />
            Frequency Settings
          </div>
        }
        bordered
      >
        <Card size='small'>
          <label className='mr-3'>Stop Displaying After User Action</label>
          <Select
            value={frequency.stopDisplaying}
            onChange={(value) =>
              handleChange(['frequency', 'stopDisplaying'], value)
            }
          >
            <Select.Option value='never'>
              Never stop displaying the popup
            </Select.Option>
            <Select.Option value='limited'>
              Stop showing the popup
            </Select.Option>
          </Select>
        </Card>

        {frequency.stopDisplaying === 'limited' && (
          <Card size='small'>
            <Checkbox
              checked={frequency.stopOptions?.emailOrButtonClick || false}
              onChange={(e) =>
                handleChange(
                  ['frequency', 'stopOptions', 'emailOrButtonClick'],
                  e.target.checked
                )
              }
            >
              Submit an email or click a button
            </Checkbox>
            <Checkbox
              checked={frequency.stopOptions?.closeOnce || false}
              onChange={(e) =>
                handleChange(
                  ['frequency', 'stopOptions', 'closeOnce'],
                  e.target.checked
                )
              }
            >
              After closing popup
            </Checkbox>
            <Checkbox
              checked={frequency.stopOptions?.closeNTimes || false}
              onChange={(e) =>
                handleChange(
                  ['frequency', 'stopOptions', 'closeNTimes'],
                  e.target.checked
                )
              }
            >
              After closing popup n times
              <InputNumber
                min={1}
                value={frequency.stopOptions?.closeTimes}
                onChange={(value) =>
                  handleChange(
                    ['frequency', 'stopOptions', 'closeTimes'],
                    value
                  )
                }
                style={{ marginLeft: 10 }}
              />
            </Checkbox>
          </Card>
        )}
      </Card>
    </Space>
  );
};

export default SegmentConfigurator;
