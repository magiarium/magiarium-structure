import { EncodedBase64UrlString } from '../../../libs';
import { ItemMetadata, ItemType } from '../../item/common';
import {
  ApiResultBase,
  LastEvaluatedKey,
  MetadataOrderByType,
} from '../common';

export type SearchPublicItemMetadataListRequest<T extends ItemType = ItemType> =
  {
    /** パスパラメータ */
    params: {
      /** アイテム種別 */
      itemType: T;
    };

    /** クエリパラメータ */
    query: {
      /** 並び順 */
      orderBy?: MetadataOrderByType;
      /** 取得上限数 */
      limit?: number;
      /** 前回検索時最後の主キー */
      lastEvaluatedKey?: EncodedBase64UrlString;
    };
  };

export type SearchPublicItemMetadataListResult<T extends ItemType = ItemType> =
  ApiResultBase<{
    results: ItemMetadata<T>[];
    lastEvaluatedKey: LastEvaluatedKey;
  }>;
