import z from 'zod';
/**
 * 日付のスキーマ
 */
export declare const SCHEMA_DATE_TIME: z.ZodString;
/**
 * 画像メタデータのスキーマ
 */
export declare const SCHEMA_IMAGE_METADATA: z.ZodObject<{
    src: z.ZodString;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    originalHeight: z.ZodNumber;
    originalWidth: z.ZodNumber;
    uploadedAt: z.ZodString;
}, z.core.$strip>;
