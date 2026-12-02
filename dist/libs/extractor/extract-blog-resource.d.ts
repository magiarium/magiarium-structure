import { ItemData } from '../../constans';
import { ExtractedResource } from './type';
/**
 * ブログリソース抽出処理
 *
 * @param itemData アイテムデータオブジェクト
 * @returns リソース抽出データ
 */
export declare const extractBlogResources: (
  itemData: ItemData<'blog'>
) => ExtractedResource[];
