import { LastEvaluatedKey } from '../../constans';
import { EncodedBase64UrlString } from './encodeBase64Url';
/**
 * LastEvaluatedKeyエンコード
 *
 * @param lastEvaluatedKey LastEvaluatedKey
 * @returns エンコード文字列
 */
export declare const encodeLastEvaluatedKey: (lastEvaluatedKey: LastEvaluatedKey) => EncodedBase64UrlString;
/**
 * LastEvaluatedKeyデコード
 *
 * @param value エンコード文字列
 * @returns LastEvaluatedKey
 */
export declare const decodeLastEvaluatedKey: (value: EncodedBase64UrlString) => LastEvaluatedKey;
