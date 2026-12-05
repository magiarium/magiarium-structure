import { ImageMetadata } from '../common';
import { MemberMessage } from './message';
/**
 * メンバー情報
 */
export type MemberInfo = MemberProfile & {
    messages: MemberMessage[];
};
/**
 * メンバープロフィール
 */
export type MemberProfile = {
    /** メンバーID */
    memberId: string;
    /** 名前 */
    name: string;
    /** 自己紹介 */
    selfIntroduction: string;
    /** アイコン */
    icon: ImageMetadata;
    /** 外部サービス */
    externalService: ExternalService[];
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
