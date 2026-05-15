import { useMemberDetail } from '@/hooks/ourTeam/member/useMemberDetail';
import { useParams } from 'react-router-dom';
import { memberDetail } from '@/hooks/ourTeam/ourTeam.type';
import { APP_BASE_URL } from '@/constants';
import { notification } from 'antd';
import draftToHtml from 'draftjs-to-html';
import { useUpdateMember } from '@/hooks/ourTeam/member/useUpdateMember';
import { EditorState, convertToRaw } from 'draft-js';
import MemberFilledForm from '../../components/MemberFilledForm';
import Back from '../../components/Back';
import { memberDto, memberSocialDto } from '@/hooks/ourTeam/ourTeam.dto';

const EditMember = () => {
  const { member_id: memberId } = useParams();
  const { data, isLoading } = useMemberDetail(memberId as string);
  const { mutate, isLoading: updateLoading } = useUpdateMember();
  const member = data?.data;
  const handleOnSubmit = (values: any, editorContent: EditorState) => {
    const contentState = editorContent.getCurrentContent();
    const rawContentState = convertToRaw(contentState);
    const htmlContent = draftToHtml(rawContentState);
    const memberSocials = member?.memberSocials?.map((item) => {
      return { id: item.id, socialId: item.socialId, link: values[item.socialId] };
    });
    const body = {
      memberInfo: {
        firstName: values.firstName,
        lastName: values.lastName,
        avatar: values.avatar,
        role: values.role,
        phoneNumber: values.phoneNumber,
        email: values.email,
        website: values.website,
        sharing: values.sharing,
        description: htmlContent,
      },
      memberSocials: memberSocials as memberSocialDto[],
    };
    mutate({id: memberId as string, body:body as memberDto}, {
      onSuccess() {
        notification.success({
          message: 'Updated successfully',
        });
      },
      onError() {
        notification.error({
          message: 'Update failed',
        });
      },
    });
  };
  return (
    <>
      <Back path={`/${APP_BASE_URL}/team/list`} title='Member List' />
      <MemberFilledForm
        member={member as memberDetail}
        isLoading={isLoading}
        updateLoading={updateLoading}
        buttonTitle='Update +'
        handleFinish={handleOnSubmit}
      />
    </>
  );
};
export default EditMember;
