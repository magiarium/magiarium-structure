import { ItemData } from '../../constans';
import { SCHEMA_BLOG_ITEM } from './schema';
import { toErrorDetails } from './toErrorDetails';
import { ValidateResult } from './validateItemData';

/**
 * ブログアイテムのバリデート処理
 * ※データ構造チェックのみ（リソースチェックは必要に応じて呼び出し元で実装）
 *
 * @param itemData アイテムデータ
 * @returns 検証結果
 */
export const validateBlogItemData = (
  itemData: ItemData<'blog'>
): ValidateResult => {
  // データチェック
  const validateItemDataResult = SCHEMA_BLOG_ITEM.safeParse(itemData);
  if (!validateItemDataResult.success) {
    return {
      success: false,
      error: {
        message: 'ブログアイテムのデータ構造が不正です。',
        type: 'VALIDATION_ERROR',
        details: toErrorDetails(itemData, validateItemDataResult.error),
      },
    };
  }

  return {
    success: true,
    data: undefined,
  };
};
