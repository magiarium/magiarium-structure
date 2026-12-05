import z from 'zod';
import { ITEM_ID_PATTERN, ITEM_STATE, ITEM_TYPE } from '../../../constans';
import { SCHEMA_DATE_TIME, SCHEMA_IMAGE_METADATA } from './common';

const SCHEMA_ITEM_METADATA = z.object({
  /** アイテムID */
  itemId: z
    .string({ error: '[メタデータ] itemIdは必須項目です。' })
    .regex(ITEM_ID_PATTERN, {
      error:
        '[メタデータ] アイテムIDのフォーマットが不正です。14桁のユニークな数値(yyyyMMddHHmmss)で指定してください。',
    }),
  /** アイテム種別 */
  itemType: z.enum(ITEM_TYPE, {
    error: `[メタデータ] 不正なアイテム種別が指定されました。enum=[${ITEM_TYPE.join(',')}].`,
  }),
  /** アイテム状態 */
  itemState: z.enum(ITEM_STATE, {
    error: `[メタデータ] 不正なアイテムステートが指定されました。enum=[${ITEM_STATE.join(',')}].`,
  }),
  /** ページタイトル */
  title: z
    .string({ error: '[メタデータ] タイトルは必須項目です。' })
    .min(1, { error: '[メタデータ] タイトルは空を許可していません。' }),
  author: z
    .string({ error: '[メタデータ] 作者は必須項目です。' })
    .min(1, { error: '[メタデータ] 作者は空を許可していません。' }),
  /** ページ説明 */
  description: z.string({
    error: '[メタデータ] descriptionは必須項目です。（空文字可）',
  }),
  /** サムネイル画像情報 */
  thumbnailImage: z.object(
    {
      ...SCHEMA_IMAGE_METADATA.shape,
      originalHeight: z.literal(515, {
        error:
          '[メタデータ] サムネイル画像のoriginalHeightは `515` の固定値である必要があります。',
      }),
      originalWidth: z.literal(515, {
        error:
          '[メタデータ] サムネイル画像のoriginalWidthは `515` の固定値である必要があります。',
      }),
    },
    {
      error: '[メタデータ] thumbnailImageは必須項目です。',
    }
  ),
  /** OGP画像情報 */
  ogpImage: z.object(
    {
      ...SCHEMA_IMAGE_METADATA.shape,
      originalHeight: z.literal(630, {
        error:
          '[メタデータ] OGP画像のoriginalHeightは `630` の固定値である必要があります。',
      }),
      originalWidth: z.literal(1200, {
        error:
          '[メタデータ] OGP画像のoriginalWidthは `1200` の固定値である必要があります。',
      }),
    },
    {
      error: '[メタデータ] ogpImageは必須項目です。',
    }
  ),
  /** 作成日時 */
  createdAt: SCHEMA_DATE_TIME,
  /** 更新日時 */
  updatedAt: SCHEMA_DATE_TIME,
  /** 公開日時 */
  publishedAt: SCHEMA_DATE_TIME,
  /** 閲覧数 */
  viewCount: z
    .number({ error: '[メタデータ] 閲覧数は必須項目です。' })
    .int({
      error: '[メタデータ] 閲覧数は0以上の整数である必要があります。',
    })
    .nonnegative({
      error: '[メタデータ] 閲覧数は0以上の整数である必要があります。',
    }),
});

export const SCHEMA_BLOG_ITEM_METADATA = SCHEMA_ITEM_METADATA.extend({
  // アイテム種別(固定)
  itemType: z.literal('blog', {
    error: '[メタデータ] 処理上、blog以外のアイテム種別を想定していません。',
  }),

  searchKey: z.object(
    {
      category: z
        .array(
          z.string({
            error:
              '[メタデータ] 検索キー配列は文字列のみを想定しています。 ※nullやundefinedを受け付けていません。(空配列可)',
          }),
          { error: '[メタデータ] カテゴリは必須項目です。(空配列可)' }
        )
        .max(
          1,
          '[メタデータ] カテゴリは最大1つのみ指定可能です。※タグの中で最も重要な大項目を設定してください。'
        ),
      tag: z.array(
        z.string({
          error:
            '[メタデータ] 検索キー配列は文字列のみを想定しています。 ※nullやundefinedを受け付けていません。(空配列可)',
        }),
        { error: '[メタデータ] タグは必須項目です。(空配列可)' }
      ),
    },
    {
      error:
        '[メタデータ] 検索キーは必須項目です。（カテゴリとタグを配列で定義してください。）',
    }
  ),
});
