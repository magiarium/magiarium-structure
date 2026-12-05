import z from 'zod';
import {
  SCHEMA_TIPTAP_NODE_IMAGE_FIGURE,
  SCHEMA_TIPTAP_NODE_LINK_CARD,
  SCHEMA_TIPTAP_NODE_PARAGRAPH,
  SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE,
} from './tiptap';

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
          SCHEMA_TIPTAP_NODE_PARAGRAPH,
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
