import z from 'zod';
import { SCHEMA_IMAGE_METADATA } from './common';

export const SCHEMA_MEMBER_PROFILE = z.object({
  memberId: z
    .string({
      error: '[メンバープロフィール] メンバーIDは必須項目です。',
    })
    .min(1, {
      error: '[メンバープロフィール] メンバーIDは空文字を許可していません。',
    })
    .regex(/^[a-z0-9_-]+$/, {
      error:
        '[メンバープロフィール] メンバーIDは数字、小文字アルファベット、アンダースコア、ハイフンのみ使用できます。',
    }),
  name: z
    .string({
      error: '[メンバープロフィール] 名前は必須項目です。',
    })
    .min(1, {
      error: '[メンバープロフィール] 名前は空文字を許可していません。',
    }),

  selfIntroduction: z.string({
    error: '[メンバープロフィール] 自己紹介は必須項目です。（空文字可）',
  }),

  icon: z.object(
    {
      ...SCHEMA_IMAGE_METADATA.shape,
      originalHeight: z.literal(515, {
        error:
          '[メンバープロフィール] iconのoriginalHeightは `515` の固定値である必要があります。',
      }),
      originalWidth: z.literal(515, {
        error:
          '[メンバープロフィール] iconのoriginalWidthは `515` の固定値である必要があります。',
      }),
    },
    {
      error: '[メンバープロフィール] iconは必須項目です。',
    }
  ),

  header: SCHEMA_IMAGE_METADATA,

  externalServices: z.array(
    z.object(
      {
        icon: z.object(
          {
            ...SCHEMA_IMAGE_METADATA.shape,
            originalHeight: z.literal(32, {
              error:
                '[メンバープロフィール] 外部サービスリンクのアイコン画像の高さは `32` の固定値を指定してください。',
            }),
            originalWidth: z.literal(32, {
              error:
                '[メンバープロフィール] 外部サービスリンクのアイコン画像の横幅は `32` の固定値を指定してください。',
            }),
          },
          {
            error:
              '[メンバープロフィール] 外部サービスリンクのiconは必須項目です。',
          }
        ),
        label: z.string().nullable(),
        href: z.url({
          protocol: /^https?$/,
          error: '[メンバープロフィール] 外部サービスリンクのURLが不正です。',
        }),
      },
      {
        error:
          '[メンバープロフィール] 外部サービスリンク配列の要素が不正です。',
      }
    )
  ),
});
