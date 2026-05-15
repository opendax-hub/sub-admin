import { Button, Form, Input, Select, Space, Tabs } from 'antd';
import notification from 'antd/lib/notification';
import {
  ContentState,
  EditorState,
  convertFromHTML,
  convertToRaw,
} from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { useUpdateArticle } from 'hooks';
import { useGetArticleById } from 'hooks/announcement/article/useGetArticleById';
import {
  Article,
  IArticletranslation,
  UpdateArticleBody,
} from 'hooks/announcement/types';
import { toNumber } from 'lodash';
import React, { useCallback, useEffect } from 'react';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { TopBar } from '../components/TopBar';
import {
  AnnoucementDetailStyles,
  AnnouncementSidebarKey,
  languages,
} from '../constants';
import { useGetArticleTagList } from '@/hooks/announcement/tags/useGetArticleList';
import TabPane from 'antd/lib/tabs/TabPane';
const { Option } = Select;

const options = Object.values(AnnouncementSidebarKey).map((key) => (
  <Option key={key} value={key}>
    {key.replace(/-/g, ' ')?.toUpperCase()}
  </Option>
));

export interface ArticleTransitionProps extends IArticletranslation {
  editorState: EditorState;
}

export default function ArticleDetail() {
  const articleId = window.location.href.split('/').pop();

  // state
  const [tagState, setTagState] = React.useState<string[]>([]);
  const [activeKey, setActiveKey] = React.useState<string>('en');

  // hooks
  const mutation = useUpdateArticle();
  const { data, refetch: handleRefetchArticle } = useGetArticleById(
    toNumber(articleId)
  );
  const { announcement: announcementDetail } = data || {
    announcement: {
      id: 0,
      photo_url: '',
      category: '',
      tags: '[]',
      translations: [],
    },
  };

  const [transition, setTransition] = React.useState<ArticleTransitionProps[]>(
    []
  );

  const { data: TagList, isLoading } = useGetArticleTagList();

  // sideEffect
  useEffect(() => {
    setAnnouncement(announcementDetail);
    if (announcementDetail) {
      if (announcementDetail.tags) {
        setTagState(JSON.parse(announcementDetail.tags) || []);
      }
      console.log(announcementDetail);

      if (announcementDetail.translations) {
        const updatedTransitions = announcementDetail.translations.map((trans) => {
          const { contentBlocks } = convertFromHTML(trans.body || '');
          return {
            ...trans,
            editorState: contentBlocks && contentBlocks.length > 0
              ? EditorState.createWithContent(ContentState.createFromBlockArray(contentBlocks))
              : EditorState.createEmpty(),
          };
        });
        setTransition(updatedTransitions);
      }
    }
  }, [announcementDetail.id, announcementDetail]);

  const [announcement, setAnnouncement] = React.useState<Article>(
    announcementDetail ?? {}
  );

  // side effects
  React.useEffect(() => {
    if (mutation.isLoading) {
      notification.open({
        message: `Updating`,
      });
    }
    notification.destroy();
    if (mutation.isSuccess) {
      notification.success({
        message: `Update Success`,
      });
    }
    if (mutation.error) {
      notification.warning({
        message: `Update Fail`,
      });
    }
  }, [mutation.isLoading, mutation.isSuccess, mutation.error]);

  const handleUpdatePublish = useCallback(async () => {
    if (announcement.id) {
      const initannouncement: UpdateArticleBody = {
        ...announcement,
        tags: JSON.stringify(tagState) || `[]`,
        translations: [...transition].map((item) => ({
          id: item.id,
          body: item.body,
          description: item.description,
          headline: item.headline,
          language: item.language,
        })),
        category:
          announcement.category === AnnouncementSidebarKey.DEFAULT
            ? ''
            : announcement.category,
        state: true,
        priority: 1,
      };

      await mutation.mutateAsync({
        id: announcement.id,
        body: initannouncement,
      });

      handleRefetchArticle();
    }
  }, [announcement, tagState, transition]);

  const handleUpdateDraft = useCallback(async () => {
    if (announcement.id) {
      await mutation.mutateAsync({
        id: announcement.id,
        body: {
          ...announcement,
          translations: [...transition].map((item) => ({
            id: item.id || undefined,
            body: item.body,
            description: item.description,
            headline: item.headline,
            language: item.language,
          })),
          tags: JSON.stringify(tagState) || `[]`,
          state: false,
          priority: 1,
        },
      });
      handleRefetchArticle();
    }
  }, [announcement, tagState, transition]);

  const handleChange = useCallback((value: string[]) => {
    setTagState(value);
  }, []);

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

  return (
    <AnnoucementDetailStyles>
      <TopBar
        announcement={transition.find(
          (item: IArticletranslation) => item.language === activeKey
        )}
        onPublish={handleUpdatePublish}
        onDraft={handleUpdateDraft}
      />
      <div className='grid grid-cols-1'>
        <div className='bg-white rounded-sm p-2 mb-2'>
          <div className='mb-3'>
            <div className='mb-3'>
              <label
                htmlFor='category'
                className='form-label inline-block mb-2 text-gray-700'
              >
                category
              </label>
              <Select
                style={{ width: '100%' }}
                placeholder='Select category'
                value={announcement.category}
                onChange={(category) =>
                  setAnnouncement((el) => ({ ...el, category }))
                }
              >
                {options}
              </Select>
            </div>
          </div>
          <div className='mb-3'>
            <label
              htmlFor='Tags'
              className='form-label inline-block mb-2 text-gray-700'
            >
              Tags
            </label>
            <Select
              mode='multiple'
              defaultValue={[]}
              onChange={handleChange}
              loading={isLoading}
              placeholder='Select tags'
              style={{ width: '100%' }}
              value={tagState}
            >
              {TagList &&
                TagList?.map((option) => (
                  <Option key={`${option.id}`} value={option.label}>
                    {option.label}
                  </Option>
                ))}
            </Select>
          </div>
          <div className='w-100 rounded-lg shadow-xl bg-gray-50 lg:w-1/2 flex flex-row align-items-center justify-content-center mx-auto mb-3'>
            <div className='m-4'>
              <div className='flex justify-center'>
                <div className='mb-3 w-96'>
                  <label
                    htmlFor='formFile'
                    className='form-label inline-block mb-2 text-gray-700'
                  >
                    Photo URL
                  </label>
                  <input
                    required
                    defaultValue={announcementDetail.photo_url}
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
              <img src={announcement.photo_url} alt='' width={300} />
            </div>
          </div>
        </div>
        <div className='bg-white rounded-sm p-2'>
          <Space>
            {languages.map((lang) => (
              <Button
                key={lang.code}
                type='dashed'
                color='primary'
                onClick={() => addTransition(lang.code)}
              >
                {lang.label}
              </Button>
            ))}
          </Space>
          <Tabs activeKey={activeKey} onChange={setActiveKey}>
            {transition.map((item) => (
              <TabPane tab={item.language.toUpperCase()} key={item.language}>
                <Form.Item label='Headline'>
                  <Input
                    value={item.headline}
                    onChange={(e) =>
                      setTransition((prev) =>
                        prev.map((el) =>
                          el.language === item.language
                            ? { ...el, headline: e.target.value }
                            : el
                        )
                      )
                    }
                  />
                </Form.Item>

                <Form.Item label='Description'>
                  <Input
                    value={item.description}
                    onChange={(e) =>
                      setTransition((prev) =>
                        prev.map((el) =>
                          el.language === item.language
                            ? { ...el, description: e.target.value }
                            : el
                        )
                      )
                    }
                  />
                </Form.Item>

                <Form.Item label='Content'>
                  <Editor
                    editorState={item.editorState}
                    onEditorStateChange={(editorState) =>
                      handleEditorChange(editorState, item.language)
                    }
                  />
                </Form.Item>
              </TabPane>
            ))}
          </Tabs>
        </div>
      </div>
    </AnnoucementDetailStyles>
  );
}
