import { EncodedBase64UrlString } from '../../../libs';
import { DateTimeString } from '../../common';
import { MemberMessage } from '../../member';
import { ApiResultBase, LastEvaluatedKey, MessageOrderByType } from '../common';
export type SearchMemberMessageRequest = {
    /** パスパラメータ */
    params: {
        /** メンバーID */
        memberId: string;
    };
    /**
     * クエリ
     * ※.prevAccessDateTimeを使用した場合、lastEvaluatedKeyは使用不可（指定しても無視されるだけなので、型定義の時点でガード）
     */
    query: {
        /** 取得上限数 */
        limit?: number;
        /** メッセージ並び順 */
        orderBy?: MessageOrderByType;
        /** 前回検索時最後の主キー */
        lastEvaluatedKey?: EncodedBase64UrlString;
    } | {
        /** 取得上限数 */
        limit?: number;
        /** メッセージ並び順 */
        orderBy: MessageOrderByType;
        /** 前回アクセスした日付 */
        prevAccessDateTime: DateTimeString;
    };
};
/** メンバーメッセージ取得結果 */
export type SearchMemberMessageResult = ApiResultBase<{
    results: MemberMessage[];
    lastEvaluatedKey: LastEvaluatedKey;
}>;
