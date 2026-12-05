import { DateTimeString } from '../../common';
import { MemberMessage } from '../../member';
import { ApiResultBase, LastEvaluatedKey, MessageOrderByType } from '../common';
export type GetMemberMessageRequest = {
    /** パスパラメータ */
    params: {
        /** メンバーID */
        memberId: string;
    };
    /**
     * クエリ
     * ※.prevAccessDateTimeを使用した場合、orderByとlastEvaluatedKeyは使用不可（指定しても無視されるだけなので、型定義の時点でガード）
     * ※．またprevAccessDateTime指定時にlimitを指定した場合、Xデーを基準に前後でlimit分取得するので結果は `limit * 2` 件になる仕様
     */
    query: {
        /** 取得上限数 */
        limit?: number;
        /** メッセージ並び順 */
        orderBy?: MessageOrderByType;
        /** 前回検索時最後の主キー */
        lastEvaluatedKey?: LastEvaluatedKey;
    } | {
        /** 取得上限数 */
        limit?: number;
        /** 前回アクセスした日付 */
        prevAccessDateTime: DateTimeString;
    };
};
/** メンバーメッセージ取得結果 */
export type GetMemberMessageResult = ApiResultBase<MemberMessage[]>;
