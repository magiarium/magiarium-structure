import { JSONContent } from '@tiptap/core';
import { DateTimeString } from '../common';
/** メッセージ本体 */
export type Message = JSONContent;
/**
 * メンバーメッセージ
 */
export type MemberMessage = {
    /** メッセージID */
    messageId: string;
    /** メンバーID */
    memberId: string;
    /** メッセージコンテンツ */
    content: Message;
    /** 投稿日時 */
    postAt: DateTimeString;
};
