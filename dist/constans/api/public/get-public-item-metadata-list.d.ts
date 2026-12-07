import { ItemId, ItemMetadata, ItemType } from '../../item/common';
import { ApiResultBase } from '../common';
export type GetPublicItemMetadataListRequest<T extends ItemType = ItemType> = {
    /** パスパラメータ */
    params: {
        /** アイテム種別 */
        itemType: T;
    };
    /** クエリパラメータ */
    query: {
        /** 取得するItemIDのリスト(カンマ区切りで複数指定可) */
        itemIds: string;
    };
};
export type GetPublicItemMetadataListResult<T extends ItemType = ItemType> = ApiResultBase<{
    results: ItemMetadata<T>[];
    failures?: ItemId[];
}>;
