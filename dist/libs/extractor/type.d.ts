/**
 * 抽出したリソース
 */
export type ExtractedResource = {
    /** リソースの抽出元となるオブジェクトフィールド */
    fromField: string;
    /** 抽出されたリソースパス */
    resourcePath: string;
};
