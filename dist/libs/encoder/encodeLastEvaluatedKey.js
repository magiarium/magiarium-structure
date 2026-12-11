import { decodeBase64Url, encodeBase64Url, } from './encodeBase64Url';
/**
 * LastEvaluatedKeyエンコード
 *
 * @param lastEvaluatedKey LastEvaluatedKey
 * @returns エンコード文字列
 */
export const encodeLastEvaluatedKey = (lastEvaluatedKey) => {
    return encodeBase64Url(JSON.stringify(lastEvaluatedKey));
};
/**
 * LastEvaluatedKeyデコード
 *
 * @param value エンコード文字列
 * @returns LastEvaluatedKey
 */
export const decodeLastEvaluatedKey = (value) => {
    return JSON.parse(decodeBase64Url(value));
};
