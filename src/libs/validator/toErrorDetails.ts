import z from 'zod';
import { ErrorDetail } from '../../constans';

/**
 * zodErrorをErrorDetail配列に変換する処理
 *
 * @param input zod解析対象のオブジェクト(元値の特定に利用します。)
 * @param zodError zodエラー
 * @returns ErrorDetail配列
 */
export const toErrorDetails = (
  input: unknown,
  zodError: z.ZodError
): ErrorDetail[] => {
  return zodError.issues.map((issue) => ({
    field: issue.path.join('.'),
    errorType: 'VALIDATION_ERROR',
    issue:
      issue.message +
      `\n value=[${JSON.stringify(getValueByPath(input, issue.path))}].`,
  }));
};

/**
 * zodErrorのパスをもとに、解析元オブジェクトから元値を取得する処理
 *
 * @param obj zodで解析したオブジェクト
 * @param path オブジェクトの対象パス
 * @returns オブジェクト対象パスの値
 */
const getValueByPath = (obj: unknown, path: PropertyKey[]): unknown => {
  return path.reduce<unknown>((current, key) => {
    if (current === null || typeof current !== 'object' || !(key in current)) {
      return undefined;
    }

    return (current as Record<PropertyKey, unknown>)[key];
  }, obj);
};
