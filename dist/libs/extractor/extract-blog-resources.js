import { extractMetadataResources } from './extract-metadata-resources';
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
    result.push(...extractBlogContentResources(itemData));
    return result;
};
/**
 * ブログコンテンツリソース抽出処理
 *
 * @param itemData アイテムデータオブジェクト
 * @returns リソース抽出データ
 */
const extractBlogContentResources = (itemData) => {
    const resources = [];
    const extract = (node, parentField) => {
        var _a, _b;
        if (!node || typeof node !== 'object')
            return;
        const target = node;
        // 画像フィギュア
        if (target.type === 'imageFigure') {
            const attrs = (_b = (_a = target.content) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.attrs;
            if (typeof (attrs === null || attrs === void 0 ? void 0 : attrs.src) === 'string') {
                resources.push({
                    fromField: `${parentField}.content.0.attrs.src`,
                    resourcePath: attrs.src,
                });
            }
        }
        // キャラクタースピーチ
        if (target.type === 'characterSpeech') {
            const attrs = target.attrs;
            const characterIcon = attrs === null || attrs === void 0 ? void 0 : attrs.characterIcon;
            if (typeof (characterIcon === null || characterIcon === void 0 ? void 0 : characterIcon.src) === 'string') {
                resources.push({
                    fromField: `${parentField}.attrs.characterIcon.src`,
                    resourcePath: characterIcon.src,
                });
            }
        }
        // リンクカード
        if (target.type === 'linkCard') {
            const attrs = target.attrs;
            const thumbnail = attrs === null || attrs === void 0 ? void 0 : attrs.thumbnail;
            if (typeof (thumbnail === null || thumbnail === void 0 ? void 0 : thumbnail.src) === 'string') {
                resources.push({
                    fromField: `${parentField}.attrs.thumbnail.src`,
                    resourcePath: thumbnail.src,
                });
            }
        }
        // インラインリンクのアイコン
        if (Array.isArray(target.marks)) {
            target.marks.forEach((mark, index) => {
                if (mark &&
                    typeof mark === 'object' &&
                    mark.type === 'inlineLink') {
                    const attrs = mark.attrs;
                    const icon = attrs === null || attrs === void 0 ? void 0 : attrs.icon;
                    if (typeof (icon === null || icon === void 0 ? void 0 : icon.src) === 'string') {
                        resources.push({
                            fromField: `${parentField}.marks.${index}.attrs.icon.src`,
                            resourcePath: icon.src,
                        });
                    }
                }
            });
        }
        // 子ノードを再帰的に探索
        if (Array.isArray(target.content)) {
            target.content.forEach((child, index) => {
                extract(child, `${parentField}.content.${index}`);
            });
        }
    };
    extract(itemData.content, 'content');
    return resources;
};
