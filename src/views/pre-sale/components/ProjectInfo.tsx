import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Typography,
  Input,
  InputNumber,
  Button,
  notification,
  Spin,
  DatePicker,
  Select,
  Space,
} from 'antd';
import _isEqual from 'lodash/isEqual';
import _pickBy from 'lodash/pickBy';
import { PreSaleProject } from '@/hooks/pre-sale/types/pre-sale';
import { useUpdatePreSaleProjectInfo } from '@/hooks/pre-sale/useUpdateProject';
import { UpdateProjectInfoDto } from '@/hooks/pre-sale/types/update-project-info';
import { toNumber } from 'lodash';
import moment from 'moment';
import { formatDistance } from 'date-fns';
import { JsonEditor } from 'json-edit-react';

const { Paragraph } = Typography;

interface ProjectInfoProps {
  data: PreSaleProject;
  refetch: () => void;
}

const ProjectInfo: React.FC<ProjectInfoProps> = ({ data, refetch }) => {
  const [editing, setEditing] = useState(false);
  const updateProjectMutation = useUpdatePreSaleProjectInfo(data.projectId);

  const defaultProjectInfo = useMemo(
    () => ({
      projectId: data.projectId,
      projectName: data.projectName,
      tokenId: data.tokenId,
      description: data.description,
      totalSupply: data.totalSupply,
      pricePerToken: data.pricePerToken,
      startTime: data.startTime,
      endTime: data.endTime,
      status: data.status,
      minBuy: data.minBuy || 0,
      maxBuy: data.maxBuy || 0,
      socialMetaJson: data.socialMetaJson,
    }),
    [data]
  );

  const [projectInfo, setProjectInfo] =
    useState<UpdateProjectInfoDto>(defaultProjectInfo);

  useEffect(() => {
    setProjectInfo(defaultProjectInfo);
  }, [defaultProjectInfo]);

  const onUpdate = useCallback(
    (key: string, value: string | number | null | Object) => {
      if (value !== null) {
        setProjectInfo((prev) => ({
          ...prev,
          [key]: value,
        }));
      }
    },
    []
  );

  const handleUpdate = useCallback(async () => {
    const updatedData = _pickBy(
      projectInfo,
      //@ts-ignore
      (value, key) => !_isEqual(value, defaultProjectInfo[key])
    );

    if (!Object.keys(updatedData).length) {
      notification.info({ message: 'No changes detected' });
      return;
    }

    notification.info({ message: 'Updating project...' });

    try {
      await updateProjectMutation.mutateAsync(updatedData);
      notification.destroy();
      notification.success({ message: 'Project updated successfully' });
      refetch();
      setEditing(false);
    } catch (error: any) {
      notification.error({ message: error?.message });
    }
  }, [updateProjectMutation, projectInfo, defaultProjectInfo, refetch]);

  return (
    <Spin spinning={updateProjectMutation.isLoading} key={data.projectId}>
      <Space direction='horizontal'>
        <Paragraph>
          <strong>Project Name: </strong>
          {editing ? (
            <Input
              value={projectInfo.projectName}
              onChange={(e) => onUpdate('projectName', e.target.value)}
            />
          ) : (
            data.projectName
          )}
        </Paragraph>
        <Paragraph>
          <strong>Description: </strong>
          {editing ? (
            <Input
              value={projectInfo.description}
              onChange={(e) => onUpdate('description', e.target.value)}
            />
          ) : (
            data.description
          )}
        </Paragraph>
        <Paragraph className='flex flex-row gap-3'>
          <strong>Currency: </strong>
          {editing ? (
            <Input
              value={projectInfo.tokenId}
              onChange={(e) => onUpdate('tokenId', e.target.value)}
            />
          ) : (
            <div className='flex flex-row items-center'>
              <img
                src={data.tokenIcon}
                alt={data.tokenId}
                style={{ width: 24, height: 24, marginRight: 8 }}
              />
              <strong>{data?.tokenId?.toUpperCase()}</strong>
            </div>
          )}
        </Paragraph>
        <Paragraph>
          <strong>Total Supply: </strong>
          {editing ? (
            <InputNumber
              min={0}
              value={toNumber(projectInfo.totalSupply)}
              onChange={(value) => onUpdate('totalSupply', value)}
            />
          ) : (
            data.totalSupply
          )}
        </Paragraph>
        <Paragraph>
          <strong>Price Per Token (USDT): </strong>
          {editing ? (
            <InputNumber
              value={toNumber(projectInfo.pricePerToken)}
              min={0}
              onChange={(value) => onUpdate('pricePerToken', value)}
            />
          ) : (
            `$${data.pricePerToken}`
          )}
        </Paragraph>
      </Space>
      <Space direction='horizontal'>
        <Paragraph>
          <strong>Start Date: </strong>
          {editing ? (
            <DatePicker
              showTime
              value={
                projectInfo.startTime ? moment(projectInfo.startTime) : null
              }
              onChange={(value) =>
                onUpdate('startTime', value ? value.valueOf() : null)
              }
            />
          ) : data?.startTime ? (
            moment(data.startTime).format('YYYY-MM-DD HH:mm:ss') +
            ` (${formatDistance(new Date(data.startTime), new Date())})`
          ) : (
            'No Value Set'
          )}
        </Paragraph>
        <Paragraph>
          <strong>End Date: </strong>
          {editing ? (
            <DatePicker
              showTime
              value={projectInfo.endTime ? moment(projectInfo.endTime) : null}
              onChange={(value) =>
                onUpdate('endTime', value ? value.valueOf() : null)
              }
            />
          ) : data?.endTime ? (
            moment(data.endTime).format('YYYY-MM-DD HH:mm:ss') +
            ` (${formatDistance(new Date(data.endTime), new Date())})`
          ) : (
            'No Value Set'
          )}
        </Paragraph>
        <Paragraph>
          <strong>Status: </strong>
          {editing ? (
            <Select
              defaultValue={projectInfo.status}
              value={projectInfo.status}
              onChange={(value) => onUpdate('status', value)}
            >
              <Select.Option value='active'>Active</Select.Option>
              <Select.Option value='upcoming'>Upcoming</Select.Option>
              <Select.Option value='completed'>Completed</Select.Option>
            </Select>
          ) : (
            <span
              style={{
                display: 'inline-block',
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor:
                  data.status === 'active'
                    ? 'green'
                    : data.status === 'upcoming'
                    ? 'blue'
                    : 'gray',
                color: 'white',
              }}
            >
              {data?.status?.toUpperCase()}
            </span>
          )}
        </Paragraph>
        <Paragraph>
          <strong>Min Buy: </strong>
          {editing ? (
            <InputNumber
              min={0}
              value={toNumber(projectInfo.minBuy)}
              onChange={(value) => onUpdate('minBuy', value)}
            />
          ) : (
            data.minBuy + ' ' + data.tokenId.toUpperCase()
          )}
        </Paragraph>
        <Paragraph>
          <strong>Max Buy: </strong>
          {editing ? (
            <InputNumber
              min={0}
              value={toNumber(projectInfo.maxBuy)}
              onChange={(value) => onUpdate('maxBuy', value)}
            />
          ) : (
            data.maxBuy + ' ' + data.tokenId.toUpperCase()
          )}
        </Paragraph>
        <Paragraph>
          <strong>Social Meta: </strong>
          {editing ? (
            <>
              <JsonEditor
                data={
                  data.socialMetaJson || {
                    website_url: '',
                    whitepaper_url: '',
                  }
                }
                setData={(value) => onUpdate('socialMetaJson', value)}
              />
            </>
          ) : (
            <pre>{JSON.stringify(data.socialMetaJson, null, 2)}</pre>
          )}
        </Paragraph>
      </Space>
      <Space>
        {editing ? (
          <>
            <Button type='primary' onClick={handleUpdate}>
              Save
            </Button>
            <Button
              type='link'
              onClick={() => {
                setProjectInfo(defaultProjectInfo);
                setEditing(false);
              }}
            >
              Cancel
            </Button>
          </>
        ) : (
          <Button type='primary' onClick={() => setEditing(true)}>
            Edit Details
          </Button>
        )}
      </Space>
    </Spin>
  );
};

export default ProjectInfo;
