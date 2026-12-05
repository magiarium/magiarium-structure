import { JSONContent } from '@tiptap/core';
import { DateTimeString } from '../common';
/** メッセージ本体 */
export type Message = JSONContent;
/** メンバーID */
export type MemberId = string;
/** メッセージID */
export type MessageId = DateTimeString;
/**
 * メンバーメッセージ
 */
export type MemberMessage = {
    /** メッセージID */
    messageId: MessageId;
    /** メンバーID */
    memberId: MemberId;
    /** メッセージコンテンツ */
    content: Message;
    /** 投稿日時 */
    postAt: DateTimeString;
};
