import { ApiResultBase, ItemData } from '../../constans';
import { SCHEMA_BLOG_ITEM } from './schema';
import { toErrorDetails } from './toErrorDetails';

export type ValidateResult = ApiResultBase<undefined>;

/**
 * ブログアイテムのバリデート処理
 * ※データ構造チェックのみ（リソースチェックは必要に応じて呼び出し元で実装）
 *
 * @param params.itemData アイテムデータ
 * @returns 検証結果
 */
export const validateBlogItem = async ({
  itemData,
}: {
  itemData: ItemData<'blog'>;
}): Promise<ApiResultBase<undefined>> => {
  // データチェック
  const validateItemDataResult = SCHEMA_BLOG_ITEM.safeParse(itemData);
  if (!validateItemDataResult.success) {
    return {
      success: false,
      error: {
        message: 'ブログアイテムのデータ構造が不正です。',
        details: toErrorDetails(itemData, validateItemDataResult.error),
      },
    };
  }

  return {
    success: true,
    results: undefined,
  };
};
