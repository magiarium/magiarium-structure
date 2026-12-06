import { extractMetadataResources } from './extract-metadata-resources';
import { extractTiptapResources } from './extract-tiptap-resources';
/**
 * ブログリソース抽出処理
 *
 * @param itemData アイテムデータオブジェクト
 * @returns リソース抽出データ
 */
export const extractBlogResources = (itemData) => {
    const result = [];
    // メタデータ(共通)
    result.push(...extractMetadataResources(itemData));
    // コンテンツ
    result.push(...extractTiptapResources(itemData.content, 'content'));
    return result;
};
