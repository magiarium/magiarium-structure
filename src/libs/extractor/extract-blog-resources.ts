import { ItemData } from '../../constans';
import { extractMetadataResources } from './extract-metadata-resources';
import { extractTiptapResources } from './extract-tiptap-resources';
import { ExtractedResource } from './type';

/**
 * ブログリソース抽出処理
 *
 * @param itemData アイテムデータオブジェクト
 * @returns リソース抽出データ
 */
export const extractBlogResources = (
  itemData: ItemData<'blog'>
): ExtractedResource[] => {
  const result: ExtractedResource[] = [];
  // メタデータ(共通)
  result.push(...extractMetadataResources(itemData));

  // コンテンツ
  result.push(...extractTiptapResources(itemData.content, 'content'));

  return result;
};
