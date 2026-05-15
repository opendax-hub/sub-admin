import {
  Button,
  Col,
  Form,
  Image,
  Input,
  Modal,
  Row,
  notification,
} from 'antd';
import CreateMemberStyle from './createMember.style';
import TextArea from 'antd/lib/input/TextArea';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import draftToHtml from 'draftjs-to-html';
import { useState } from 'react';
import { useForm } from 'antd/lib/form/Form';
import { useFetchSocial } from '@/hooks/ourTeam/social/useFetchSocial';
import { useAddSocial } from '@/hooks/ourTeam/social/useAddSocial';
import { useCreateMember } from '@/hooks/ourTeam/member/useCreateMember';
import { APP_BASE_URL } from '@/constants';
import Back from '../../components/Back';
import { memberDto, memberSocialDto } from '@/hooks/ourTeam/ourTeam.dto';

type socialFormT = { name: string };
const CreateMember = () => {
  const { data } = useFetchSocial();
  const { mutate: socialMutate } = useAddSocial();
  const { mutate: memberMutate, isLoading } = useCreateMember();
  const socialArr = data?.data;
  const handleSubmitForm = (values: any) => {
    const descriptionValue = values.description;
    const htmlContent = draftToHtml(descriptionValue);
    const memberSocials = socialArr?.map((item) => {
      if(values[item.id] !== undefined){
        return { socialId: item.id, link: values[item.id] };
      }
    });
    const memberSocialsFilter = memberSocials?.filter(social=> (social !== undefined && social.link));
    const body: memberDto = {
      memberInfo: {
        firstName: values.firstName,
        lastName: values.lastName,
        avatar: values.avatar,
        role: values.role,
        phoneNumber: values.phoneNumber,
        email: values.email,
        website: values.website,
        sharing: values.sharing ? values.sharing : "" ,
        description: htmlContent,
      },
      memberSocials: memberSocialsFilter as memberSocialDto[],
    };
    memberMutate(body, {
      onSuccess() {
        notification.success({
          message: 'Created successfully',
        });
      },
      onError() {
        notification.error({
          message: 'Create failed',
        });
      },
    });
    form.resetFields();
  };

  const [form] = useForm();
  const [socialForm] = useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    socialForm.submit();
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleSocialFormSubmit = (body: socialFormT) => {
    socialMutate(body, {
      onSuccess() {
        notification.success({
          message: 'Created successfully',
        });
      },
      onError() {
        notification.error({
          message:'Create failed',
        });
      },
    });
    socialForm.resetFields();
  };
  return (
    <>
      <Back path={`/${APP_BASE_URL}/team/list`} title='Member List' />
      <CreateMemberStyle>
        <div className='py-3 px-16'>
          <Form form={form} layout='vertical' onFinish={handleSubmitForm}>
            <Form.Item>
              {isLoading ? (
                <Button type='primary' loading>
                  Add +
                </Button>
              ) : (
                <Button type='primary' htmlType='submit'>
                  Add +
                </Button>
              )}
            </Form.Item>

            <Row gutter={10}>
              <Col span={8}>
                <Form.Item
                  name='firstName'
                  label='First Name'
                >
                  <Input placeholder='First name' />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label='Last Name'
                  name='lastName'
                >
                  <Input placeholder='Last name' />
                </Form.Item>
              </Col>

              <Col span={8}>
                <Form.Item
                  label='Email'
                  name='email'
                >
                  <Input type='email' placeholder='Email' />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={10}>
              <Col span={8}>
                <Form.Item
                  name='role'
                  label='Role'
                >
                  <Input placeholder='Role' />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  label='Phone Number'
                  name='phoneNumber'
                >
                  <Input placeholder='Phone Number' />
                </Form.Item>
              </Col>

              <Col span={8}>
                <Form.Item
                  label='Avatar'
                  name='avatar'
                >
                  <Input type='url' placeholder='Avatar Url ' />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item label='Sharing' name='sharing'>
              <TextArea rows={4} placeholder='Sharing' />
            </Form.Item>
            <div className='flex'>
              <span
                style={{ fontSize: 20, display: 'block', marginBottom: 20 }}
              >
                Member social
              </span>
              <Button
                onClick={showModal}
                style={{ marginLeft: 5 }}
                size='small'
                type='primary'
              >
                Add Social
              </Button>
              <Modal
                title='Add social'
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
              >
                <Form onFinish={handleSocialFormSubmit} form={socialForm}>
                  <Form.Item label='Social name' name='name'>
                    <Input placeholder='Facebook, Instagram,.....' />
                  </Form.Item>
                </Form>
              </Modal>
            </div>

            {socialArr?.map((item, index) => (
              <Form.Item
                key={index}
                name={item.id}
                label={`${item.name} Link`}
              >
                <Input type='url' placeholder={`Enter link ${item.name}`} />
              </Form.Item>
            ))}
            <Form.Item
              label='Website'
              name='website'
            >
              <Input type='url' placeholder='Website' />
            </Form.Item>
            <Form.Item name='description' label='Description'>
              <Editor
                wrapperClassName='demo-wrapper'
                editorClassName='demo-editor'
              />
            </Form.Item>
          </Form>
        </div>
      </CreateMemberStyle>
    </>
  );
};

export default CreateMember;
