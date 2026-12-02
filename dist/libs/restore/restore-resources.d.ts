import { ItemData } from '../../constans';
import { ExtractedResource } from '../extractor/type';
/**
 * 抽出済みリソースをアイテムデータに復元する
 *
 * @param itemData アイテムデータ
 * @param resources 抽出済みリソース一覧
 * @returns リソース復元後のアイテムデータ
 */
export declare const restoreResources: <T extends ItemData>(itemData: T, resources: ExtractedResource[]) => T;
