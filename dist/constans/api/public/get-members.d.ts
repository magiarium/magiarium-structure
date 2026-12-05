import { DateTimeString } from '../../common';
import { MemberInfo } from '../../member';
import { ApiResultBase } from '../common';
export type GetMembersRequest = {
    query: {
        prevAccessDateTime?: DateTimeString;
    };
};
/** メンバー情報取得結果 */
export type GetMembersResult = ApiResultBase<MemberInfo[]>;
