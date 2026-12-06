import { MemberProfile } from '../../constans';
import { SCHEMA_MEMBER_PROFILE } from './schema/memberProfile';
import { toErrorDetails } from './toErrorDetails';

/**
 * メンバープロフィールのバリデート処理
 *
 * @param memberProfile メンバープロフィール
 * @returns バリデート結果
 */
export const validateMemberProfile = (memberProfile: MemberProfile) => {
  const validateMemberProfileResult =
    SCHEMA_MEMBER_PROFILE.safeParse(memberProfile);
  if (!validateMemberProfileResult.success) {
    return {
      success: false,
      error: {
        message: 'メンバープロフィールのデータ構造が不正です。',
        details: toErrorDetails(
          memberProfile,
          validateMemberProfileResult.error
        ),
      },
    };
  }
  return {
    success: true,
    results: undefined,
  };
};
