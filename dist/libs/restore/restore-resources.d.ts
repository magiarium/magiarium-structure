import { ExtractedResource } from '../extractor/type';
/**
 * 抽出済みリソースを元データに復元する
 *
 * @param originalData 元データ
 * @param resources 抽出済みリソース一覧
 * @returns リソース復元後データ
 */
export declare const restoreResources: (originalData: object, resources: ExtractedResource[]) => object;
