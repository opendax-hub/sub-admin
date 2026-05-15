import { ArrowLeftOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import React from 'react';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { ArticlePreview } from '../containers/ArticlePreview';
import { IArticletranslation } from '@/hooks/announcement/types';
interface TopBarProps {
  announcement?: IArticletranslation;
  onPublish: () => void;
  onDraft: () => void;
}
export const TopBar = (props: TopBarProps) => {
  const { announcement, onPublish, onDraft } = props;
  // state
  const navigate = useAppNavigate();

  const goBack = () => {
    navigate(-1);
  };
  return (
    <>
      <div className='prev__announcement__list flex flex-row justify-between'>
        <div>
          <ArrowLeftOutlined onClick={goBack} />
          <span>Announcement List</span>
        </div>
        <div className='flex flex-row gap-2'>
          <button
            onClick={onPublish}
            className='bg-green-500 hover:bg-green-400 text-white font-bold py-2 px-4 border-b-4 border-green-700 hover:border-green-500 rounded'
          >
            Publish
          </button>
          <button
            onClick={onDraft}
            className='bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded'
          >
            Draft
          </button>
        </div>
      </div>
    </>
  );
};
