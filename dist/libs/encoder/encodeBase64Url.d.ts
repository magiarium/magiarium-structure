export type EncodedBase64UrlString = string;
/**
 * Base64URLエンコード
 */
export declare const encodeBase64Url: (value: string) => EncodedBase64UrlString;
/**
 * Base64URLデコード
 */
export declare const decodeBase64Url: (value: EncodedBase64UrlString) => string;
