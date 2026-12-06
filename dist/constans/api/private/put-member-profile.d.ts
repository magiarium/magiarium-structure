import { MemberId, MemberProfile } from '../../member';
import { ApiResultBase } from '../common';
/** メンバープロフィール登録リクエスト */
export type PutMemberProfileRequest = {
    params: {
        memberId: MemberId;
    };
    body: Omit<MemberProfile, 'memberId'>;
};
/** メンバープロフィール登録結果 */
export type PutMemberProfileResult = ApiResultBase<undefined>;
