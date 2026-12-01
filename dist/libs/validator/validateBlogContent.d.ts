import { ApiResultBase, ItemData } from '../../constans';
export type ValidateResult = ApiResultBase<undefined>;
/**
 * ブログアイテムのバリデート処理
 * ※データ構造チェックのみ（リソースチェックは必要に応じて呼び出し元で実装）
 *
 * @param params.itemData アイテムデータ
 * @returns 検証結果
 */
export declare const validateBlogItem: ({ itemData, }: {
    itemData: ItemData<"blog">;
}) => Promise<ApiResultBase<undefined>>;
