/**
 * MARK一覧
 */
export const TIPTAP_MARKS = [
  'bold',
  'italic',
  'strike',
  'underline',
  'highlight',
  'rubyText',
  'inlineQuote',
  'color',
  'kbd',
  'textStyle',
  'inlineLink',
] as const;

/**
 * リンクのtarget一覧
 */
export const TARGETS = ['_self', '_parent', '_top', '_blank'] as const;

/** コードブロック登録済み言語 */
export const CODE_BLOCK_LANGUAGES = [
  'html',
  'css',
  'scss',
  'js',
  'ts',
  'java',
  'sql',
  'sh',
  'md',
] as const;
