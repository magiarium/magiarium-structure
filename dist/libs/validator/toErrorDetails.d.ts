import z from 'zod';
import { ErrorDetail } from '../../constans';
/**
 * zodErrorをErrorDetail配列に変換する処理
 *
 * @param input zod解析対象のオブジェクト(元値の特定に利用します。)
 * @param zodError zodエラー
 * @returns ErrorDetail配列
 */
export declare const toErrorDetails: (input: unknown, zodError: z.ZodError) => ErrorDetail[];
