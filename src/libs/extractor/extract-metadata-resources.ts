import { ItemData } from '../../constans';
import { ExtractedResource } from './type';

/**
 * メタデータリソース抽出処理
 *
 * @param itemData アイテムデータ
 * @returns リソース抽出データ
 */
export const extractMetadataResources = (
  itemData: ItemData
): ExtractedResource[] => {
  const result: ExtractedResource[] = [];
  // サムネイル
  if (itemData.thumbnailImage.src) {
    result.push({
      fromField: 'thumbnailImage.src',
      resourcePath: itemData.thumbnailImage.src,
    });
  }
  // OGP画像
  if (itemData.ogpImage.src) {
    result.push({
      fromField: 'ogpImage.src',
      resourcePath: itemData.ogpImage.src,
    });
  }
  return result;
};
