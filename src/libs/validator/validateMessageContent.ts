import { Message } from '../../constans';
import { SCHEMA_MESSAGE } from './schema/message';
import { toErrorDetails } from './toErrorDetails';
import { ValidateResult } from './validateItemData';

export const validateMessage = (message: Message): ValidateResult => {
  const validateMessageResult = SCHEMA_MESSAGE.safeParse(message);
  if (!validateMessageResult.success) {
    return {
      success: false,
      error: {
        message: 'メッセージのデータ構造が不正です。',
        details: toErrorDetails(message, validateMessageResult.error),
      },
    };
  }
  return {
    success: true,
    results: undefined,
  };
};
