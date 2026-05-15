/* eslint-disable eqeqeq */
import React, { useCallback, useEffect, useState } from 'react';
import {
  Button,
  Form,
  Input,
  notification,
  Select,
  Space,
  Switch,
  Tabs,
} from 'antd';
import {
  EditorState,
  ContentState,
  convertFromHTML,
  convertToRaw,
} from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { useCreateArticle } from 'hooks';
import { useGetArticleTagList } from '@/hooks/announcement/tags/useGetArticleList';
import { SaveOutlined, FileTextOutlined } from '@ant-design/icons';
import {
  AnnoucementCreateStyles,
  AnnouncementSidebarKey,
  languages,
  layout,
  templateAnnouncement,
} from '../constants';
import { Article } from '@/hooks/announcement/types';

const IMAGE_URL_REGEX = /(https?:\/\/.*\.(?:png|jpg))/i;

const CreateEditiorTab = ()=> {
  const mutation = useCreateArticle();
  const { data: TagList, isLoading } = useGetArticleTagList();
  const [form] = Form.useForm();

  const [announcement, setAnnouncement] = useState({
    state: false,
    priority: 1,
    photo_url: '',
    thumbnail_url: '',
    category: '',
    name: '',
  });

  const [useTemplate, setUseTemplate] = useState(false);
  const [tag, setTag] = useState<string[]>([]);
  const [activeKey, setActiveKey] = useState<string>('en');
  const [transition, setTransition] = useState([
    {
      language: 'en',
      headline: '',
      description: '',
      body: '',
      editorState: EditorState.createEmpty(),
    },
  ]);

  useEffect(() => {
    if (mutation.isLoading) notification.open({ message: `Creating` });
    if (mutation.isSuccess) {
      handleReset();
      notification.success({ message: `Create Success` });
    }
    if (mutation.error) notification.warning({ message: `Create Fail` });
    return () => notification.destroy();
  }, [mutation.isLoading, mutation.isSuccess, mutation.error]);

  useEffect(() => {
    if (
      useTemplate &&
      announcement.category !== AnnouncementSidebarKey.DEFAULT
    ) {
      const template =
        templateAnnouncement[
          announcement.category as keyof typeof templateAnnouncement
        ];
      setTransition(
        template
          ? template.map((item) => ({
              ...item,
              editorState: EditorState.createWithContent(
                ContentState.createFromBlockArray(
                  convertFromHTML(item.body || '').contentBlocks
                )
              ),
            }))
          : [
              {
                language: 'en',
                headline: '',
                description: '',
                body: '',
                editorState: EditorState.createEmpty(),
              },
            ]
      );
    }
  }, [announcement.category, useTemplate]);

  const handleEditorChange = useCallback(
    (editorState: EditorState, language: string) => {
      setTransition((prev) =>
        prev.map((item) =>
          item.language === language
            ? {
                ...item,
                editorState,
                body: draftToHtml(
                  convertToRaw(editorState.getCurrentContent())
                ),
              }
            : item
        )
      );
    },
    []
  );

  const addTransition = (language: string) => {
    setTransition((prev) => {
      if (prev.some((item) => item.language === language)) {
        notification.warning({
          message: 'Language already exists',
          description: `The language ${language.toUpperCase()} already exists.`,
        });
        return prev;
      }

      return [
        ...prev,
        {
          language,
          headline: '',
          description: '',
          body: '',
          editorState: EditorState.createEmpty(),
        },
      ];
    });
    setActiveKey(language);
  };

  const handleChange = (value: string[]) => setTag(value);

  const handleCreateArticle = (isPublished: boolean) => {
    if (!IMAGE_URL_REGEX.test(announcement.photo_url))
      return notification.error({ message: 'Invalid Photo URL' });
    if (!IMAGE_URL_REGEX.test(announcement.thumbnail_url))
      return notification.error({ message: 'Invalid Thumbnail URL' });

    const newArticle: Article = {
      photo_url: announcement.photo_url,
      tags: JSON.stringify(tag) || '[]',
      translations: transition.map(
        ({ language, headline, description, body }) => ({
          language,
          headline,
          description,
          body,
        })
      ),
      category:
        announcement.category === AnnouncementSidebarKey.DEFAULT
          ? ''
          : announcement.category,
      state: isPublished,
      priority: 1,
    };
    mutation.mutate(newArticle);
  };

  const handleReset = () => {
    setAnnouncement({
      state: false,
      priority: 1,
      photo_url: '',
      thumbnail_url: '',
      category: '',
      name: '',
    });
    setTag([]);
    setTransition([
      {
        language: 'en',
        headline: '',
        description: '',
        body: '',
        editorState: EditorState.createEmpty(),
      },
    ]);
    setActiveKey('en');
    form.resetFields();
  };

  return (
    <AnnoucementCreateStyles>
      <Form {...layout} form={form} name='control-ref'>
        <div className='bg-white p-2 mb-2 w-100 d-flex align-items-center justify-content-between'>
          <h2>Create Custom</h2>
          <div className='d-flex items-center gap-2'>
            
            <Button
          
              icon={<FileTextOutlined />}
              onClick={() => handleCreateArticle(false)}
              className='bg-green-300'
            >
              Draft
            </Button>
            <Button
              type='primary'
              icon={<FileTextOutlined />}
              onClick={() => handleCreateArticle(true)}
            >
              Public
            </Button>
          </div>
        </div>

        <div className='bg-white p-2 mb-2'>
          <Form.Item name='category' label='Category'>
            <Select
              placeholder='Select category'
              value={announcement.category}
              onChange={(category) =>
                setAnnouncement((el) => ({ ...el, category }))
              }
            >
              {Object.values(AnnouncementSidebarKey).map((key) => (
                <Select.Option key={key} value={key}>
                  {key.replace(/-/g, ' ').toUpperCase()}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label='Apply Category Template'>
            <Switch
              checked={useTemplate}
              onChange={() => setUseTemplate(!useTemplate)}
            />
          </Form.Item>
          <Form.Item name='tag' label='Tags'>
            <Select
              mode='multiple'
              onChange={handleChange}
              loading={isLoading}
              placeholder='Select tags'
            >
              {TagList?.map(({ id, label }) => (
                <Select.Option key={id} value={label}>
                  {label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div className=' rounded-lg shadow-xl bg-gray-50 lg:w-1/2 flex flex-row align-items-center justify-content-center mx-auto mb-3'>
            <div className='m-4'>
              <div className='flex justify-center'>
                <div className='mb-3'>
                  <label
                    htmlFor='formFile'
                    className='form-label inline-block mb-2 text-gray-700'
                  >
                    Thumbnail URL
                  </label>
                  <p className='text-danger'>
                    * Make thumbnail image:{' '}
                    <a
                      target='_blank'
                      href='https://www.iloveimg.com/resize-image'
                    >
                      iloveimg.com
                    </a>
                    <br />* Resize width=54
                  </p>
                  <input
                    required
                    onChange={(e) =>
                      setAnnouncement((el) => ({
                        ...el,
                        thumbnail_url: e.target.value,
                      }))
                    }
                    value={announcement.thumbnail_url}
                    className='form-control block w-full px-3 py-1.5 text-base font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-gray-300 rounded transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none'
                    type='text'
                    placeholder='https://i.imgur.com/BsKB4xq.jpeg'
                    id='formFile'
                  />
                </div>
              </div>
            </div>
            <div>
              <img
                src={announcement.thumbnail_url}
                alt='thumbnail_url'
                width={300}
              />
            </div>
          </div>

          <div className=' rounded-lg shadow-xl bg-gray-50 lg:w-1/2 flex flex-row align-items-center justify-content-center mx-auto mb-3'>
            <div className='m-4'>
              <div className='flex justify-center'>
                <div className='mb-3'>
                  <label
                    htmlFor='formFile'
                    className='form-label inline-block mb-2 text-gray-700'
                  >
                    Photo URL
                  </label>
                  <p className='text-danger'>
                    *Compress image:{' '}
                    <a target='_blank' href='https://tinypng.com/'>
                      tinypng.com
                    </a>
                  </p>
                  <input
                    required
                    value={announcement.photo_url}
                    onChange={(e) =>
                      setAnnouncement((el) => ({
                        ...el,
                        photo_url: e.target.value,
                      }))
                    }
                    className='form-control block w-full px-3 py-1.5 text-base font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-gray-300 rounded transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none'
                    type='text'
                    placeholder='https://i.imgur.com/BsKB4xq.jpeg'
                    id='formFile'
                  />
                </div>
              </div>
            </div>
            <div>
              <img src={announcement.photo_url} alt='photo_url' width={300} />
            </div>
          </div>
        </div>

        <div className='bg-white p-2'>
          <Space>
            {languages.map((lang) => (
              <Button
                key={lang.code}
                type='dashed'
                onClick={() => addTransition(lang.code)}
              >
                {lang.label}
              </Button>
            ))}
          </Space>

          <Tabs activeKey={activeKey} onChange={setActiveKey}>
            {transition.map(
              ({ language, headline, description, editorState }) => (
                <Tabs.TabPane tab={language.toUpperCase()} key={language}>
                  <Form.Item label='Headline'>
                    <Input
                      value={headline}
                      onChange={(e) =>
                        setTransition((prev) =>
                          prev.map((item) =>
                            item.language === language
                              ? { ...item, headline: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </Form.Item>
                  <Form.Item label='Description'>
                    <Input
                      value={description}
                      onChange={(e) =>
                        setTransition((prev) =>
                          prev.map((item) =>
                            item.language === language
                              ? { ...item, description: e.target.value }
                              : item
                          )
                        )
                      }
                    />
                  </Form.Item>
                  <Form.Item label='Content'>
                    <Editor
                      editorState={editorState}
                      onEditorStateChange={(state) =>
                        handleEditorChange(state, language)
                      }
                    />
                  </Form.Item>
                </Tabs.TabPane>
              )
            )}
          </Tabs>
        </div>
      </Form>
    </AnnoucementCreateStyles>
  );
}

export default CreateEditiorTab;
