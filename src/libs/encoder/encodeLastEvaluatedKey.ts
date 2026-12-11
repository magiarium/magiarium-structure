import { LastEvaluatedKey } from '../../constans';
import {
  decodeBase64Url,
  encodeBase64Url,
  EncodedBase64UrlString,
} from './encodeBase64Url';

/**
 * LastEvaluatedKeyエンコード
 *
 * @param lastEvaluatedKey LastEvaluatedKey
 * @returns エンコード文字列
 */
export const encodeLastEvaluatedKey = (
  lastEvaluatedKey: LastEvaluatedKey
): EncodedBase64UrlString => {
  return encodeBase64Url(JSON.stringify(lastEvaluatedKey));
};

/**
 * LastEvaluatedKeyデコード
 *
 * @param value エンコード文字列
 * @returns LastEvaluatedKey
 */
export const decodeLastEvaluatedKey = (
  value: EncodedBase64UrlString
): LastEvaluatedKey => {
  return JSON.parse(decodeBase64Url(value));
};
