import z from 'zod';
/**
 * 日付のスキーマ
 */
export const SCHEMA_DATE_TIME = z
    .string({ error: '日付データは必須項目です。' })
    .regex(/^(?!0{14}$)\d{14}$/, '不正な日付フォーマットが指定されました。14文字の数値(yyyyMMddHHmmss)をstring型の文字列で指定してください。また0埋めは本番データとして許可されていません。');
/**
 * 画像メタデータのスキーマ
 */
export const SCHEMA_IMAGE_METADATA = z.object({
    /** 画像パス */
    src: z
        .string({ error: '[画像] リソースパスは必須項目です。' })
        .min(1, '[画像] リソースパスは空文字を許可していません。'),
    /** タイトル(任意) */
    title: z.string().nullable().optional(),
    /** 代替テキスト(任意) */
    alt: z.string().nullable().optional(),
    /** 画像の原寸（高さ） */
    originalHeight: z
        .number({ error: '[画像] originalHeightは必須項目です。' })
        .int()
        .positive({ error: '[画像] originalHeightは正数を指定してください。' }),
    /** 画像の原寸（横幅） */
    originalWidth: z
        .number({ error: '[画像] originalWidthは必須項目です。' })
        .int()
        .positive({ error: '[画像] originalHeightは正数を指定してください。' }),
    /** アップロード日 */
    uploadedAt: SCHEMA_DATE_TIME,
});
