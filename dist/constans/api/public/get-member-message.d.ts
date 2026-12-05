import { MemberMessage } from '../../member';
import { ApiResultBase, LastEvaluatedKey } from '../common';
export type GetMemberMessageRequest = {
    /** パスパラメータ */
    params: {
        /** メンバーID */
        memberId: string;
    };
    query: {
        /** 取得上限数 */
        limit?: number;
        /** 前回検索時最後の主キー */
        lastEvaluatedKey?: LastEvaluatedKey;
    };
};
export type GetMemberMessageResult = ApiResultBase<MemberMessage[]>;
