import { MemberProfile } from '../../constans';
/**
 * メンバープロフィールのバリデート処理
 *
 * @param memberProfile メンバープロフィール
 * @returns バリデート結果
 */
export declare const validateMemberProfile: (memberProfile: MemberProfile) => {
    success: boolean;
    error: {
        message: string;
        details: import("../..").ErrorDetail[];
    };
    results?: undefined;
} | {
    success: boolean;
    results: undefined;
    error?: undefined;
};
