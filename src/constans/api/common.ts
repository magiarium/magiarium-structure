export type ApiResultBase<T> =
  | {
      success: true;
      results: T;
    }
  | {
      success: false;
      error: {
        message: string;
        details?: ErrorDetail[];
      };
    };

/** エラー種別 */
export const ERROR_TYPE = [
  'SYSTEM_ERROR',
  'BUSINESS_ERROR',
  'VALIDATION_ERROR',
  'AUTHORIZATION_ERROR',
  'NOT_FOUND',
] as const;
export type ErrorType = (typeof ERROR_TYPE)[number];

/** エラー詳細 */
export type ErrorDetail = {
  /** エラー発生箇所 */
  field: string;
  /** エラー種別 */
  errorType: ErrorType;
  /** エラー内容 */
  issue: string;
  /** カスタム */
  custom?: Record<string, unknown>;
};

/** LastEvaluatedKey */
export type LastEvaluatedKey = {
  pk: string;
  sk: string;
  gsiPk: string;
  gsiSk: string;
};

/** メタデータ並び順種別 */
export const METADATA_ORDER_BY_TYPE = [
  'published_at_desc',
  'published_at_asc',
  'view_count_desc',
  'view_count_asc',
] as const;
export type MetadataOrderByType = (typeof METADATA_ORDER_BY_TYPE)[number];

/** メッセージ並び順種別 */
export const MESSAGE_ORDER_BY_TYPE = ['post_at_desc', 'post_at_asc'] as const;
export type MessageOrderByType = (typeof MESSAGE_ORDER_BY_TYPE)[number];

/**
 * API例外処理用のカスタムエラークラス
 *
 * @template T エラー発生時に返却するレスポンスボディの型
 */
export class CustomError<T = undefined> extends Error {
  /** HTTPステータスコード */
  statusCode: number;
  /** エラー発生時に返却するレスポンスボディ */
  body: T;

  /**
   * CustomError生成コンストラクタ
   *
   * @param params エラー情報
   * @param params.statusCode HTTPステータスコード
   * @param params.body エラー発生時に返却するレスポンスボディ */
  constructor({ statusCode, body }: { statusCode: number; body: NoInfer<T> }) {
    super('CustomError');
    this.statusCode = statusCode;
    this.body = body;
  }
}
