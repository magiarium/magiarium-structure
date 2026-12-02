import { extractBlogResources } from './extract-blog-resources';
export const extractItemResources = (itemData) => {
    switch (itemData.itemType) {
        case 'blog':
            return extractBlogResources(itemData);
        default:
            throw new Error('予期せぬアイテム種別が指定されました。');
    }
};
