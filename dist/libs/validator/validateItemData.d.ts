import { ApiResultBase, ItemData } from '../../constans';
export type ValidateResult = ApiResultBase<undefined>;
/**
 * アイテムデータのバリデート処理
 *
 * @param itemData アイテムデータ
 * @returns バリデート結果
 */
export declare const validateItemData: (itemData: ItemData) => ValidateResult;
