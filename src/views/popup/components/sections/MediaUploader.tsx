import React, { useState } from 'react';
import { Button, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { UploadChangeParam } from 'antd/lib/upload';
import _isEqual from 'lodash/isEqual';

interface MediaUploaderProps {
  onUpdate: (data: { base64_image: string | null }) => void;
  image_url?: string;
}

const MediaUploader: React.FC<MediaUploaderProps> = ({
  image_url,
  onUpdate,
}) => {
  const [image, setImage] = useState<string | null>(image_url || null);

  const getBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageChange = async (info: UploadChangeParam) => {
    const file = info.fileList[info.fileList.length - 1]?.originFileObj;
    if (file) {
      const base64 = await getBase64(file);
      setImage(base64);
    }
  };

  return (
    <div>
      <h2 className='text-lg font-bold mb-2'>Media</h2>
      <Upload
        listType='picture'
        showUploadList={false}
        beforeUpload={() => false}
        onChange={handleImageChange}
        accept='image/*'
      >
        <Button icon={<UploadOutlined />}>Select Image</Button>
      </Upload>
      {image && (
        <img
          width={200}
          src={image}
          className='rounded mt-3 border max-w-full h-auto'
          alt='Preview'
        />
      )}
      <p className='mt-2 text-sm text-gray-500'>
        Current Image URL:{' '}
        <a href={image_url} target='_blank' rel='noopener noreferrer'>
          {image_url}
        </a>
      </p>
      <Button
        disabled={_isEqual(image_url, image)}
        className='mt-3'
        type='primary'
        onClick={() => onUpdate({ base64_image: image })}
      >
        Update Image
      </Button>
    </div>
  );
};

export default MediaUploader;
