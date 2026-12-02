import { extractBlogResources } from './extract-blog-resource';
import { extractMetadataResource } from './extract-metadata-resource';
export const extractItemResource = (itemData) => {
    switch (itemData.itemType) {
        case 'blog':
            return [
                ...extractBlogResources(itemData),
                ...extractMetadataResource(itemData),
            ];
        default:
            throw new Error('予期せぬアイテム種別が指定されました。');
    }
};
