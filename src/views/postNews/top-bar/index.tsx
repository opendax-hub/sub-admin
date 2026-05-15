import { Button } from 'antd';
import React from 'react';
import { SendOutlined } from '@ant-design/icons';
interface PostNewsTopbarProps {
  handleSubmit: () => void;
  loading: boolean;
}

export const PostNewsTopbar: React.FC<PostNewsTopbarProps> = ({
  handleSubmit,
  loading,
}: PostNewsTopbarProps) => {
  return (
    <div className='post-news-container_top-bar'>
      <Button
        loading={loading}
        icon={<SendOutlined />}
        type='primary'
        onClick={handleSubmit}
      >
        Post
      </Button>
    </div>
  );
};
