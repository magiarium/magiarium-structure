import z from 'zod';
import {
  SCHEMA_TIPTAP_MARK,
  SCHEMA_TIPTAP_NODE_IMAGE_FIGURE,
  SCHEMA_TIPTAP_NODE_LINK_CARD,
  SCHEMA_TIPTAP_NODE_PARAGRAPH,
  SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE,
} from './tiptap';

const SCHEMA_TIPTAP_NODE_MESSAGE_PARAGRAPH =
  SCHEMA_TIPTAP_NODE_PARAGRAPH.extend({
    content: z
      .array(
        z.discriminatedUnion(
          'type',
          [
            z.object({
              type: z.literal('text'),
              text: z
                .string({
                  error:
                    '[テキストノード] テキストノードのテキストは必須項目です。',
                })
                .min(1, {
                  error: '[テキストノード] 空文字は許可していません。',
                }),
              marks: z.array(SCHEMA_TIPTAP_MARK).optional(),
            }),
            z.object({
              type: z.literal('hardBreak'),
              marks: z.array(SCHEMA_TIPTAP_MARK).optional(),
            }),
          ],
          {
            error:
              '[インラインノード] 不正なインラインノードが指定されました。enum=[text, hardBreak].',
          }
        ),
        {
          error: '[パラグラフ] contentは必須項目です。',
        }
      )
      .min(1, {
        error: '[パラグラフ] contentを空配列にすることはできません。',
      }),
  }).superRefine((node, ctx) => {
    const hasVisibleText = node.content.some(
      (item) => item.type === 'text' && item.text.trim().length > 0
    );

    if (!hasVisibleText) {
      ctx.addIssue({
        code: 'custom',
        path: ['content'],
        message: '[パラグラフ] 空のパラグラフは許可していません。',
      });
    }
  });

export const SCHEMA_MESSAGE = z.object({
  type: z.literal('doc', {
    error:
      '[メッセージ] メッセージはTiptapJSONとして、 typeは `doc` から記載してください。',
  }),
  content: z
    .array(
      z.discriminatedUnion(
        'type',
        [
          SCHEMA_TIPTAP_NODE_IMAGE_FIGURE,
          SCHEMA_TIPTAP_NODE_MESSAGE_PARAGRAPH,
          SCHEMA_TIPTAP_NODE_LINK_CARD,
          SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE,
        ],
        {
          error: '[メッセージ] 不正なノード種別が指定されました。',
        }
      ),
      {
        error: '[メッセージ] contentは必須項目です。',
      }
    )
    .min(1, {
      error:
        '[メッセージ] contentは必須項目のため、空配列は許可されていません。',
    }),
});
