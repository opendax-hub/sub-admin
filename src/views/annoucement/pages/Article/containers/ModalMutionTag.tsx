import React from 'react';
import { useAddArticleTag } from '@/hooks/announcement/tags/useAddArticleTag';
import { useUpdateArticleTag } from '@/hooks/announcement/tags/useUpdateArticleTag';
import { ArticleTag } from '@/hooks/announcement/types/article/tags';
import { Form, Input, Modal } from 'antd';

interface ModalMutionTagProps {
  visible: boolean;
  onClose: () => void;
  actionType: boolean;
  tag?: ArticleTag;
  refetch: () => void;
}

const ModalMutionTag: React.FC<ModalMutionTagProps> = ({
  visible,
  onClose,
  actionType,
  tag,
  refetch,
}) => {
  const [form] = Form.useForm();

  const { mutateAsync: handleAddTag } = useAddArticleTag();
  const { mutateAsync: handleUpdateTag } = useUpdateArticleTag();

  React.useEffect(() => {
    if (visible) {
      if (actionType && tag) {
        form.setFieldsValue({
          label: tag.label,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, actionType, tag, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (actionType && tag) {
        await handleUpdateTag({ id: tag.id.toString(), tag: values });
      } else {
        await handleAddTag(values);
      }
      refetch();
      onClose();
    } catch (error) {
      console.log('Validation Failed:', error);
    } finally {
      refetch();
    }
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Modal
      title={actionType ? 'Edit Article Tag' : 'Add Article Tag'}
      visible={visible}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <Form form={form} layout='vertical'>
        <Form.Item
          name='label'
          label='Tag label'
          rules={[{ required: true, message: 'Please enter the tag label!' }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ModalMutionTag;
