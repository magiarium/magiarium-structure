import { MemberId, MemberInfo } from '../../member';
import { ApiResultBase, MessageOrderByType } from '../common';
export type GetMemberInfoRequest = {
  query?: {
    /** メンバーID */
    memberIds?: MemberId[];
    /** メンバーごとのメッセージ取得件数 */
    limitMessage?: number;
    /** メッセージ並び順 */
    messageOrderBy?: MessageOrderByType;
  };
};
/** メンバー情報取得結果 */
export type GetAllMemberInfoResult = ApiResultBase<MemberInfo[]>;
