import { ItemData } from '../../constans';
import { ExtractedResource } from './type';
/**
 * メタデータリソース抽出処理
 *
 * @param itemData アイテムデータ
 * @returns リソース抽出データ
 */
export declare const extractMetadataResource: (
  itemData: ItemData
) => ExtractedResource[];
