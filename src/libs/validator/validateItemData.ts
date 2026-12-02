import { ApiResultBase, ItemData } from '../../constans';
import { validateBlogItemData } from './validateBlogItemData';

export type ValidateResult = ApiResultBase<undefined>;

/**
 * アイテムデータのバリデート処理
 *
 * @param itemData アイテムデータ
 * @returns バリデート結果
 */
export const validateItemData = (itemData: ItemData): ValidateResult => {
  switch (itemData.itemType) {
    case 'blog':
      return validateBlogItemData(itemData);
    default:
      throw new Error(
        `予期せぬデータ種別が指定されました。itemType=[${itemData.itemType}]`
      );
  }
};
