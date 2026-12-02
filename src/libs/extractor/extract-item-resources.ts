import { ItemData } from '../../constans';
import { extractBlogResources } from './extract-blog-resources';
import { ExtractedResource } from './type';

export const extractItemResources = (
  itemData: ItemData
): ExtractedResource[] => {
  switch (itemData.itemType) {
    case 'blog':
      return extractBlogResources(itemData);
    default:
      throw new Error('予期せぬアイテム種別が指定されました。');
  }
};
