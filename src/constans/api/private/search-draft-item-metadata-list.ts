import { ItemMetadata, ItemType } from '../../item/common';
import { ApiResultBase, LastEvaluatedKey } from '../common';

// リクエストパラメータはなし
export type SearchDraftItemMetadataListRequest<T extends ItemType = ItemType> =
  {
    /** パスパラメータ */
    params: {
      /** アイテム種別 */
      itemType: T;
    };
  };

/** 下書きメタデータ一覧検索結果 */
export type SearchDraftItemMetadataListResult<T extends ItemType = ItemType> =
  ApiResultBase<{
    results: ItemMetadata<T>[];
    lastEvaluatedKey: LastEvaluatedKey;
  }>;
