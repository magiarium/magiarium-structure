import { ItemData } from '../../constans';
import { ValidateResult } from './validateItemData';
/**
 * ブログアイテムのバリデート処理
 * ※データ構造チェックのみ（リソースチェックは必要に応じて呼び出し元で実装）
 *
 * @param params.itemData アイテムデータ
 * @returns 検証結果
 */
export declare const validateBlogItemData: (itemData: ItemData<"blog">) => ValidateResult;
