import { JSONContent } from '@tiptap/core';
import { ApiResultBase } from '../common';
/** メッセージ投稿リクエスト */
export type PostMemberMessageRequest = {
    /** パスパラメータ */
    params: {
        /** メンバーID */
        memberId: string;
    };
    /** ボディ */
    body: JSONContent;
};
/** メンバーメッセージ投稿結果 */
export type PostMemberMessageResult = ApiResultBase<undefined>;
