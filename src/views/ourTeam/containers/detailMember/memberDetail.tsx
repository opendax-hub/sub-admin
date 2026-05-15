import { useMemberDetail } from '@/hooks/ourTeam/member/useMemberDetail'
import React from 'react'
import { useParams } from 'react-router-dom';
import { memberDetail } from '@/hooks/ourTeam/ourTeam.type';
import { APP_BASE_URL } from '@/constants';
import Back from '../../components/Back';
import MemberFilledForm from '../../components/MemberFilledForm';


const MemberDetail = () => {
    const {member_id: memberId} = useParams();
    const {data, isLoading} = useMemberDetail(memberId as string);
    const member = data?.data;
  return (
    <>
    <Back path={`/${APP_BASE_URL}/team/list`} title='Member List'/>
     <MemberFilledForm member={member as memberDetail} isLoading={isLoading} disabled={true} handleFinish={()=>""}/>
    </>
   
  )
}
export default MemberDetail