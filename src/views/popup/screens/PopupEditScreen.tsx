import React, { memo, useState } from 'react';
import { message as antdMessage, Card, Tabs } from 'antd';
import { FaEye } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import BehaviorSection from '../components/sections/BehaviorSection';
import BodyEditorSection from '../components/sections/BodyEditorSection';
import ButtonEventSection from '../components/sections/ButtonEventSection';
import ContentEditor from '../components/sections/ContentEditor';
import MediaUploader from '../components/sections/MediaUploader';
import ScheduleSection from '../components/sections/ScheduleSection';
import TargetsSection from '../components/sections/TargetsSection';
import { useGetPopup, useUpdatePopup } from '@/hooks/popup/usePopup';
import PopupPreview from '../components/preview/PopupPreview';

const { TabPane } = Tabs;

const PopupEditScreen = () => {
  const { popupId = '' } = useParams<{ popupId: string }>();
  const { data: popup, refetch } = useGetPopup(popupId);
  const updatePopup = useUpdatePopup();
  const [preview, setPreview] = useState(false);

  if (!popup) return <Card loading={true} />

  const updateSection = async (payload: any, section: string) => {
    antdMessage.loading(`Updating ${section}…`, 0);
    try {
      await updatePopup.mutateAsync({ id: popupId, data: payload });
      antdMessage.destroy();
      antdMessage.success(`${section} updated successfully`);
      refetch();
    } catch {
      antdMessage.destroy();
      antdMessage.error(`Failed to update ${section}`);
    }
  };

  return (
    <div className='w-full min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-8 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 space-y-10'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold'>Edit Popup {popup.popupId ? popupId : '___'}</h1>
        <div className='flex items-center gap-4'>
          <button
            className='bg-blue-500 text-white px-4 py-2 rounded'
            onClick={() => setPreview(true)}
          >
            <FaEye className='inline mr-2' />
            Preview
          </button>
        </div>
      </div>
      {preview && (
        <div className='fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50'>
          <PopupPreview popup={popup} onClose={() => setPreview(false)} />
        </div>
      )}

      <Tabs
        defaultActiveKey='content'
        type='card'
        destroyInactiveTabPane
        size='large'
      >
        <TabPane tab='📝 Content' key='content'>
          <Card>
            <ContentEditor
              translations={popup.popupTranslations || []}
              onUpdate={(data) => updateSection({ content: data }, 'Content')}
            />
          </Card>
        </TabPane>

        <TabPane tab='✏️ Body' key='body'>
          <Card>
            <BodyEditorSection
              translations={popup.popupTranslations || []}
              onUpdate={(data) => updateSection({ content: data }, 'Body')}
            />
          </Card>
        </TabPane>

        <TabPane tab='🖼️ Media' key='media'>
          <Card>
            <MediaUploader
              image_url={popup.imageUrl}
              onUpdate={(data) => updateSection({ media: data }, 'Image')}
            />
          </Card>
        </TabPane>

        <TabPane tab='🎯 Targets' key='targets'>
          <Card>
            <TargetsSection
              defaultPages={popup.targetPages}
              defaultCountries={popup.targetCountries}
              defaultDevices={popup.targetDevices}
              defaultUserGroups={popup.targetUserGroups}
              defaultLoginStatus={popup.targetLoginStatus}
              onUpdate={(data) => updateSection({ targets: data }, 'Targets')}
            />
          </Card>
        </TabPane>

        <TabPane tab='📅 Schedule' key='schedule'>
          <Card>
            <ScheduleSection
              startDate={popup.startDate}
              endDate={popup.endDate}
              onUpdate={(data) => updateSection({ schedule: data }, 'Schedule')}
            />
          </Card>
        </TabPane>

        <TabPane tab='⚙️ Behavior' key='behavior'>
          <Card>
            <BehaviorSection
              close_after={popup.closeAfter}
              close_on_esc={Boolean(popup.closeOnEsc)}
              show_on_load={Boolean(popup.showOnLoad)}
              show_on_click={Boolean(popup.showOnClick)}
              show_on_scroll={Boolean(popup.showOnScroll)}
              show_after_delay={popup.showAfterDelay}
              do_not_show_again={Boolean(popup.doNotShowAgain)}
              show_on_time_spent={popup.showOnTimeSpent}
              show_on_exit_intent={Boolean(popup.showOnExitIntent)}
              close_on_overlay_click={Boolean(popup.closeOnOverlayClick)}
              onUpdate={(data) => updateSection({ behavior: data }, 'Behavior')}
            />
          </Card>
        </TabPane>

        <TabPane tab='🔘 Button Event' key='button'>
          <Card>
            <ButtonEventSection
              button_event_type={popup.buttonEventType}
              button_url={popup.buttonUrl}
              button_metadata={popup.buttonMetadata}
              onUpdate={(data) =>
                updateSection({ button_event: data }, 'Button Event')
              }
            />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default memo(PopupEditScreen);
