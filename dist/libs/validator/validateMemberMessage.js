import { SCHEMA_MESSAGE } from './schema/message';
import { toErrorDetails } from './toErrorDetails';
/**
 * メンバーメッセージのバリデート処理
 *
 * @param message メッセージ
 * @returns バリデート結果
 */
export const validateMemberMessage = (message) => {
    const validateMessageResult = SCHEMA_MESSAGE.safeParse(message);
    if (!validateMessageResult.success) {
        return {
            success: false,
            error: {
                message: 'メッセージのデータ構造が不正です。',
                type: 'VALIDATION_ERROR',
                details: toErrorDetails(message, validateMessageResult.error),
            },
        };
    }
    return {
        success: true,
        data: undefined,
    };
};
