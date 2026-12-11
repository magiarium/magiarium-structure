export type EncodedBase64UrlString = string;

/**
 * Base64URLエンコード
 */
export const encodeBase64Url = (value: string): EncodedBase64UrlString => {
  const bytes = new TextEncoder().encode(value);

  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join(
    ''
  );

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

/**
 * Base64URLデコード
 */

export const decodeBase64Url = (value: EncodedBase64UrlString): string => {
  if (!/^[A-Za-z0-9_-]*$/.test(value)) {
    throw new Error('Invalid Base64URL string');
  }

  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');

  const binary = atob(base64 + '='.repeat((4 - (base64.length % 4)) % 4));

  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

  return new TextDecoder('utf-8', {
    fatal: true,
  }).decode(bytes);
};
