import { ImageMetadata } from '../common';
import { MemberId, MemberMessage } from './message';
/**
 * メンバー情報
 */
export type MemberInfo = MemberProfile & {
    /** 最新メッセージ */
    latestMessage: MemberMessage;
    /** 新規メッセージ件数 */
    newMessageCount: number;
};
/**
 * メンバープロフィール
 */
export type MemberProfile = {
    /** メンバーID */
    memberId: MemberId;
    /** 名前 */
    name: string;
    /** 自己紹介 */
    selfIntroduction: string;
    /** アイコン画像 */
    icon: ImageMetadata;
    /** ヘッダー画像 */
    header: ImageMetadata;
    /** 外部サービス */
    externalServices: ExternalService[];
};
/**
 * 外部サービス
 */
export type ExternalService = {
    /** アイコン */
    icon: ImageMetadata;
    /** ラベル */
    label: string;
    /** リンクＵＲＬ */
    href: string;
};
