import { ItemData } from '../../constans';
import { extractBlogResources } from './extract-blog-resource';
import { extractMetadataResource } from './extract-metadata-resource';
import { ExtractedResource } from './type';

export const extractItemResource = (
  itemData: ItemData
): ExtractedResource[] => {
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
