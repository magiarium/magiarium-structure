import { JSONContent } from '@tiptap/core';
import { ExtractedResource } from './type';

export const extractTiptapResources = (
  tiptapJson: JSONContent,
  parentPath?: string
): ExtractedResource[] => {
  const results: ExtractedResource[] = [];

  const extract = (node: unknown, parentField: string): void => {
    if (!node || typeof node !== 'object') return;

    const target = node as Record<string, unknown>;

    // 画像フィギュア
    if (target.type === 'imageFigure') {
      const attrs = (
        target.content as Record<string, unknown>[] | undefined
      )?.[0]?.attrs as Record<string, unknown> | undefined;

      if (typeof attrs?.src === 'string') {
        results.push({
          fromField: `${parentField}.content.0.attrs.src`,
          resourcePath: attrs.src,
        });
      }
    }

    // キャラクタースピーチ
    if (target.type === 'characterSpeech') {
      const attrs = target.attrs as Record<string, unknown> | undefined;
      const characterIcon = attrs?.characterIcon as
        Record<string, unknown> | undefined;

      if (typeof characterIcon?.src === 'string') {
        results.push({
          fromField: `${parentField}.attrs.characterIcon.src`,
          resourcePath: characterIcon.src,
        });
      }
    }

    // リンクカード
    if (target.type === 'linkCard') {
      const attrs = target.attrs as Record<string, unknown> | undefined;
      const thumbnail = attrs?.thumbnail as Record<string, unknown> | undefined;

      if (typeof thumbnail?.src === 'string') {
        results.push({
          fromField: `${parentField}.attrs.thumbnail.src`,
          resourcePath: thumbnail.src,
        });
      }
    }

    // インラインリンクのアイコン
    if (Array.isArray(target.marks)) {
      target.marks.forEach((mark, index) => {
        if (
          mark &&
          typeof mark === 'object' &&
          (mark as Record<string, unknown>).type === 'inlineLink'
        ) {
          const attrs = (mark as Record<string, unknown>).attrs as
            Record<string, unknown> | undefined;
          const icon = attrs?.icon as Record<string, unknown> | undefined;

          if (typeof icon?.src === 'string') {
            results.push({
              fromField: `${parentField}.marks.${index}.attrs.icon.src`,
              resourcePath: icon.src,
            });
          }
        }
      });
    }

    // 子ノードを再帰的に探索
    if (Array.isArray(target.content)) {
      target.content.forEach((child, index) => {
        extract(child, `${parentField}.content.${index}`);
      });
    }
  };

  extract(tiptapJson, parentPath ?? '');

  return results;
};
