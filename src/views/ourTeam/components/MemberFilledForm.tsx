import { Button, Col, Form, Image, Input, Row, Spin } from 'antd';
import TextArea from 'antd/lib/input/TextArea';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { useEffect, useState } from 'react';
import { useForm } from 'antd/lib/form/Form';
import { memberDetail } from '@/hooks/ourTeam/ourTeam.type';
import { ContentState, EditorState, convertFromHTML } from 'draft-js';
import CreateMemberStyle from '../screen/createMember/createMember.style';
type Props = {
  handleFinish: (value: any, editorContent: EditorState) => void;
  buttonTitle?: string;
  isLoading: boolean;
  updateLoading?: boolean;
  disabled?: boolean;
  member: memberDetail;
};
const MemberFilledForm = ({
  member,
  isLoading,
  updateLoading,
  buttonTitle = '',
  disabled = false,
  handleFinish,
}: Props) => {
  const [form] = useForm();
  const socialArr = member?.memberSocials;
  const content = member ? member?.description : 'wait for data....';
  const [editorState, setEditorState] = useState<EditorState>();

  useEffect(() => {
    const initialValues = {
      firstName: member?.firstName,
      lastName: member?.lastName,
      email: member?.email,
      role: member?.role,
      phoneNumber: member?.phoneNumber,
      avatar: member?.avatar,
      sharing: member?.sharing,
      website: member?.website,
    };
    setEditorState(() => {
      if (!content) {
        return EditorState.createEmpty();
      }
      if (!convertFromHTML(content as string).contentBlocks) {
        return EditorState.createEmpty();
      }
      return EditorState.createWithContent(
        ContentState.createFromBlockArray(
          convertFromHTML(content as string).contentBlocks
        )
      );
    });

    form.setFieldsValue(initialValues);
    return () => {
      form.resetFields();
    };
  }, [form, member, content]);

  if (isLoading)
    return (
      <div className=' min-h-screen flex items-center justify-center'>
        <Spin />
      </div>
    );
  return (
    <CreateMemberStyle>
      <div className='py-3 px-16'>
        <Form
          onFinish={(value) => handleFinish(value, editorState as EditorState)}
          form={form}
          layout='vertical'
        >
          <Form.Item>
            {buttonTitle && updateLoading ? (
              <Button type='primary' loading>
                {buttonTitle}
              </Button>
            ) : (
              <Button htmlType='submit' type='primary'>
                {buttonTitle}
              </Button>
            )}
          </Form.Item>

          <Row gutter={10}>
            <Col span={8}>
              <Form.Item
                name='firstName'
                label='First Name'
              >
                <Input readOnly={disabled} placeholder='First name' />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label='Last Name'
                name='lastName'
              >
                <Input readOnly={disabled} placeholder='Last name' />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                label='Email'
                name='email'
              >
                <Input readOnly={disabled} type='email' placeholder='Email' />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={10}>
            <Col span={8}>
              <Form.Item
                name='role'
                label='Role'
              >
                <Input readOnly={disabled} placeholder='Role' />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label='Phone Number'
                name='phoneNumber'
              >
                <Input readOnly={disabled} placeholder='Phone Number' />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                label='Avatar'
                name='avatar'
              >
                <Input type='url' readOnly={disabled} placeholder='Avatar Url ' />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item label='Sharing' name='sharing'>
            <TextArea readOnly={disabled} rows={4} placeholder='Sharing' />
          </Form.Item>
          <span style={{ fontSize: 20, display: 'block', marginBottom: 20 }}>
            Member social
          </span>
          {socialArr?.map((item, index) => (
            <Form.Item
              key={index}
              name={item.socialId}
              label={`${item.social.name} Link`}
              initialValue={item.link}
            >
              <Input
                type='url'
                readOnly={disabled}
                placeholder={`Enter link ${item.social.name}`}
              />
            </Form.Item>
          ))}
          <Form.Item
            label='Website'
            name='website'
          >
            <Input type='url' readOnly={disabled} placeholder='Website' />
          </Form.Item>
          <Form.Item name='description' label='Description'>
            <Editor
              readOnly={disabled}
              editorState={editorState}
              wrapperClassName='demo-wrapper'
              editorClassName='demo-editor'
              onEditorStateChange={setEditorState}
            />
          </Form.Item>
        </Form>
      </div>
    </CreateMemberStyle>
  );
};

export default MemberFilledForm;
