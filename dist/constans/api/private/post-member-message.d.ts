import { Message } from '../../member';
import { ApiResultBase } from '../common';
/** メッセージ投稿リクエスト */
export type PostMemberMessageRequest = {
    /** パスパラメータ */
    params: {
        /** メンバーID */
        memberId: string;
    };
    /** ボディ */
    body: Message;
};
/** メンバーメッセージ投稿結果 */
export type PostMemberMessageResult = ApiResultBase<undefined>;
