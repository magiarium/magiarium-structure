import z from 'zod';
import { SCHEMA_IMAGE_METADATA } from './common';
import { CODE_BLOCK_LANGUAGES, TARGETS, TIPTAP_MARKS } from './constants';

/**
 * Tiptapコンテンツのスキーマ
 */
export const SCHEMA_TIPTAP_CONTENT: z.ZodType = z.lazy(() =>
  z.object(
    {
      type: z.literal('doc', {
        error:
          '[コンテンツルート] コンテンツはTiptapJSONとして、 typeは `doc` から記載してください。',
      }),

      content: z
        .array(SCHEMA_TIPTAP_NODE_BLOCK, {
          error: '[コンテンツルート] コンテンツは必須項目です。',
        })
        .min(1, { error: '[コンテンツルート] ブログコンテンツ要素が空です。' }),
    },
    {
      error: '[ブログ] ブログコンテンツはTiptapJSON形式である必要があります。',
    }
  )
);

/**
 * Tiptapブロックノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_BLOCK: z.ZodType = z.lazy(() =>
  z.discriminatedUnion(
    'type',
    [
      SCHEMA_TIPTAP_NODE_BLOCKQUOTE,
      SCHEMA_TIPTAP_NODE_CODE_BLOCK,
      SCHEMA_TIPTAP_NODE_HARD_BREAK,
      SCHEMA_TIPTAP_NODE_HEADING,
      SCHEMA_TIPTAP_NODE_IMAGE_FIGURE,
      SCHEMA_TIPTAP_NODE_BULLET_LIST,
      SCHEMA_TIPTAP_NODE_ORDERED_LIST,
      SCHEMA_TIPTAP_NODE_PARAGRAPH,
      SCHEMA_TIPTAP_NODE_TABLE_FIGURE,
      SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE,
      SCHEMA_TIPTAP_NODE_CHARACTER_SPEECH,
      SCHEMA_TIPTAP_NODE_TIPS,
      SCHEMA_TIPTAP_NODE_LINK_CARD,
    ],
    {
      error: '[ノードブロック] 不正なノード種別が指定されました。',
    }
  )
);

/**
 * Tiptapハードブレークノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_HARD_BREAK = z.object({
  type: z.literal('hardBreak'),
});

/**
 * Tiptapコードブロックノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_CODE_BLOCK = z.object({
  type: z.literal('codeBlock'),
  attrs: z
    .object({
      language: z
        .enum(CODE_BLOCK_LANGUAGES, {
          error: `[コードブロック] 想定していない言語が指定されました。サポート対象の言語のみを指定してください。（対象外言語を使用したい場合はnullを指定してください。）enum=[${CODE_BLOCK_LANGUAGES.join(',')}]`,
        })
        .nullable()
        .optional(),
    })
    .optional(),
  content: z
    .array(
      z.object({
        type: z.literal('text', {
          error:
            '[コードブロック] コンテンツの配列要素に不正なノード種別が設定されました。コードブロックのコンテンツは、ノード種別 `text` のみを許可しています。',
        }),
        text: z.string({
          error:
            '[コードブロック] コンテンツのテキストはstring型にしてください。',
        }),
      })
    )
    .min(
      1,
      '[コードブロック] 空のコードブロックが登録されました。コードブロックを使用する場合、1行以上のテキストが必須です。'
    ),
});

/**
 * Tiptapマークのスキーマ
 */
const SCHEMA_TIPTAP_MARK = z.discriminatedUnion(
  'type',
  [
    z.object({
      type: z.literal('bold'),
    }),
    z.object({
      type: z.literal('italic'),
    }),
    z.object({
      type: z.literal('strike'),
    }),
    z.object({
      type: z.literal('code'),
    }),
    z.object({
      type: z.literal('underline'),
    }),
    z.object({
      type: z.literal('highlight'),
      attrs: z.object({
        color: z
          .string({
            error: '[ハイライト] ハイライトのcolor（背景色）は必須項目です。',
          })
          .min(1, {
            error:
              '[ハイライト] ハイライトのcolor（背景色）は空文字を許可していません。',
          }),
      }),
    }),
    z.object({
      type: z.literal('rubyText'),
      attrs: z.object({
        rt: z
          .string({
            error: '[ルビ] ルビテキストはstring型のみを許可しています。',
          })
          .min(1, {
            error:
              '[ルビ] ルビテキストが入力されていません。ルビテキストを入力するか、不要であればルビを解除してください。',
          }),
      }),
    }),
    z.object({
      type: z.literal('inlineQuote'),
    }),
    z.object({
      type: z.literal('color'),
      attrs: z.object({
        color: z
          .string({ error: '[カラー] color（テキストカラー）は必須項目です。' })
          .min(
            1,
            '[カラー] color(テキストカラー)は空文字を許可していません。不要であればMARKごと削除してください。'
          ),
      }),
    }),
    z.object({
      type: z.literal('kbd'),
    }),
    z.object({
      type: z.literal('textStyle'),
      attrs: z
        .object({
          color: z.string().optional(),
          backgroundColor: z.string().optional(),
          fontFamily: z.string().optional(),
          fontSize: z.string().optional(),
        })
        .optional(),
    }),
    z.object({
      type: z.literal('inlineLink'),
      attrs: z.object({
        href: z
          .string({
            error: '[インラインリンク] リンク先URLは必須項目です。',
          })
          .min(1, {
            error: '[インラインリンク] リンク先URLは空文字を許可していません。',
          }),
        target: z.enum(TARGETS, {
          error: `[インラインリンク] targetに不正な値が指定されました。enum=[${TARGETS.join(',')}]`,
        }),
        rel: z.string().nullable().optional(),
        class: z.string().nullable().optional(),
        icon: SCHEMA_IMAGE_METADATA.extend({
          originalHeight: z.literal(32, {
            error:
              '[インラインリンク] アイコン画像の高さはクライアントの仕様上、`32` の固定値を指定してください。',
          }),
          originalWidth: z.literal(32, {
            error:
              '[インラインリンク] アイコン画像の横幅はクライアントの仕様上、`32` の固定値を指定してください。',
          }),
        })
          .nullable()
          .optional(),
      }),
    }),
  ],

  {
    error: `[インラインマーク] 不正なマークが検知されました。enum=[${TIPTAP_MARKS.join(',')}].`,
  }
);

/**
 * インラインノード
 */
const SCHEMA_TIPTAP_NODE_INLINE = z.discriminatedUnion(
  'type',
  [
    z.object({
      type: z.literal('text'),
      text: z.string({
        error: '[テキストノード] テキストノードのテキストは必須項目です。',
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
      '[インラインノード] 不正なインラインノードが指定されました。enum=[text, hardbreak].',
  }
);

const ALIGNS = ['left', 'center', 'right', 'justify'] as const;

/**
 * Tiptapパラグラフノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_PARAGRAPH = z.object({
  type: z.literal('paragraph'),
  attrs: z
    .object({
      textAlign: z
        .enum(ALIGNS, {
          error: `[パラグラフ] textAlignに不正な値が設定されました。enum=[${ALIGNS.join(',')}].`,
        })
        .nullable()
        .optional(),
    })
    .optional(),
  content: z.array(SCHEMA_TIPTAP_NODE_INLINE).optional(),
});

/**
 * Tiptap見出しノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_HEADING = z.object({
  type: z.literal('heading'),
  attrs: z.object(
    {
      level: z.union([z.literal(3), z.literal(4), z.literal(5)], {
        error:
          '[見出し] ブログコンテンツの見出しレベルは[3, 4, 5]のいずれかを指定してください。また、コンテンツ内で見出しレベルをスキップしないでください。',
      }),
      textAlign: z
        .enum(ALIGNS, {
          error: `[見出し] textAlignに不正な値が設定されました。enum=[${ALIGNS.join(',')}].`,
        })
        .nullable()
        .optional(),
    },
    {
      error: '[見出し] attrsは必須項目です。',
    }
  ),
  content: z
    .array(SCHEMA_TIPTAP_NODE_INLINE, {
      error: '[見出し] 見出し要素のコンテンツは必須項目です。',
    })
    .min(1, {
      error: '[見出し] 見出し要素のコンテンツは空配列を許可していません。',
    }),
});

/**
 * 引用ブロック
 */
const SCHEMA_TIPTAP_NODE_BLOCKQUOTE = z.object({
  type: z.literal('blockquote'),
  content: z
    .array(
      z.lazy(() => SCHEMA_TIPTAP_NODE_BLOCK),
      {
        error: '[引用ブロック] 引用ブロック要素のコンテンツは必須項目です。',
      }
    )
    .min(1, {
      error:
        '[引用ブロック] 引用ブロック要素のコンテンツは空配列を許可していません。',
    }),
});

/**
 * Tiptap画像ノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_IMAGE = z.object({
  type: z.literal('image'),

  attrs: z.object(
    {
      ...SCHEMA_IMAGE_METADATA.shape,
      width: z
        .number({
          error:
            '[画像] widthはnumber型にしてください。 ※こちらはTiptapによるリサイズ表示用の任意項目の値のため、画像原寸はoriginalWidthに指定してください。',
        })
        .nullable()
        .optional(),
      height: z
        .number({
          error:
            '[画像] heightはnumber型にしてください。※こちらはTiptapによるリサイズ表示用の任意項目のため、画像原寸はoriginalHeightに指定してください。',
        })
        .nullable()
        .optional(),
    },
    {
      error: '[画像] attrsは必須項目です。',
    }
  ),
});

/**
 * Tiptapキャプションノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_CAPTION = z
  .object({
    type: z.literal('caption'),

    attrs: z.object(
      {
        captionSide: z.enum(['bottom', 'top'], {
          error:
            '[キャプション] キャプション位置に不正な値が指定されました。。enum=[bottom, top].',
        }),
      },
      {
        error: '[キャプション] attrsは必須項目です。',
      }
    ),

    content: z.array(SCHEMA_TIPTAP_NODE_INLINE).nullable().optional(),
  })
  .nullable()
  .optional();

/**
 * 画像フィギュアノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_IMAGE_FIGURE = z.object({
  type: z.literal('imageFigure'),
  content: z.tuple(
    [SCHEMA_TIPTAP_NODE_IMAGE, SCHEMA_TIPTAP_NODE_CAPTION.optional()],
    {
      error:
        '[画像フィギュア] 画像本体は必須項目です。※キャプションは任意で指定可能です。',
    }
  ),
});

/**
 * Tiptapリスト要素ノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_LIST_ITEM = z.object({
  type: z.literal('listItem'),

  content: z
    .tuple([SCHEMA_TIPTAP_NODE_PARAGRAPH], {
      error: '[リスト要素] 一つ以上の段落要素が必須です。',
    })
    .rest(SCHEMA_TIPTAP_NODE_BLOCK),
});

/**
 * Tiptap順不同リストノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_BULLET_LIST = z.object({
  type: z.literal('bulletList'),
  content: z
    .array(SCHEMA_TIPTAP_NODE_LIST_ITEM, {
      error: '[順不同リスト] コンテンツは必須項目です。',
    })
    .min(1, { error: '[順不同リスト] リストには一つ以上の要素が必須です。' }),
});

/**
 * Tiptap順序付きリストノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_ORDERED_LIST = z.object({
  type: z.literal('orderedList'),
  attrs: z.object(
    {
      start: z.number({
        error: '[順序付きリスト] startにはnumber型を指定してください。',
      }),
      type: z.string().nullable().optional(),
    },
    {
      error: '[順序付きリスト] attrsは必須項目です。',
    }
  ),
  content: z
    .array(SCHEMA_TIPTAP_NODE_LIST_ITEM, {
      error: '[順序付きリスト] コンテンツは必須項目です。',
    })
    .min(1, { error: '[順序付きリスト] リストには一つ以上の要素が必須です。' }),
});

/**
 * Tiptapテーブルヘッダーノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TABLE_HEADER = z.object({
  type: z.literal('tableHeader'),
  attrs: z.object(
    {
      colspan: z
        .number({
          error:
            '[テーブルヘッダー] colspanには1以上の数字をnumber型で指定してください。',
        })
        .min(1, {
          error:
            '[テーブルヘッダー] colspanには1以上の数字をnumber型で指定してください。',
        }),
      rowspan: z
        .number({
          error:
            '[テーブルヘッダー] rowspanには1以上の数字をnumber型で指定してください。',
        })
        .min(1, {
          error:
            '[テーブルヘッダー] rowspanには1以上の数字をnumber型で指定してください。',
        }),
      colwidth: z
        .array(
          z.number({
            error:
              '[テーブルヘッダー] colwidthの配列要素はnumber型で指定してください。',
          })
        )
        .nullable()
        .optional(),
      align: z
        .enum(ALIGNS, {
          error: `[テーブルヘッダー] alignに不正な値が設定されました。enum=[${ALIGNS.join(',')}].`,
        })
        .nullable()
        .optional(),
    },
    {
      error: '[テーブルヘッダー] attrsは必須項目です。',
    }
  ),
  content: z
    .array(SCHEMA_TIPTAP_NODE_BLOCK, {
      error: '[テーブルヘッダー] コンテンツは必須項目です。',
    })
    .min(
      1,
      '[テーブルヘッダー] テーブルヘッダーのコンテンツは空配列を許可していません。'
    ),
});

/**
 * Tiptapテーブルセルノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TABLE_CELL = z.object({
  type: z.literal('tableCell'),
  attrs: z.object(
    {
      colspan: z
        .number({
          error:
            '[テーブルセル] colspanには1以上の数字をnumber型で指定してください。',
        })
        .min(1, {
          error:
            '[テーブルセル] colspanには1以上の数字をnumber型で指定してください。',
        }),
      rowspan: z
        .number({
          error:
            '[テーブルセル] rowspanには1以上の数字をnumber型で指定してください。',
        })
        .min(1, {
          error:
            '[テーブルセル] rowspanには1以上の数字をnumber型で指定してください。',
        }),
      colwidth: z
        .array(
          z.number({
            error:
              '[テーブルセル] colwidthの配列要素はnumber型で指定してください。',
          })
        )
        .nullable()
        .optional(),
      align: z
        .enum(ALIGNS, {
          error: `[テーブルセル] alignに不正な値が設定されました。enum=[${ALIGNS.join(',')}].`,
        })
        .nullable()
        .optional(),
    },
    {
      error: '[テーブルセル] attrsは必須項目です。',
    }
  ),
  content: z.array(SCHEMA_TIPTAP_NODE_BLOCK),
});

/**
 * Tiptapテーブル行ノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TABLE_ROW = z.object({
  type: z.literal('tableRow'),
  content: z
    .array(
      z.discriminatedUnion(
        'type',
        [SCHEMA_TIPTAP_NODE_TABLE_CELL, SCHEMA_TIPTAP_NODE_TABLE_HEADER],
        {
          error:
            '[テーブル行] テーブル行要素のコンテンツには"テーブルヘッダー"、あるいは"テーブルセル"のみ指定可能です。',
        }
      ),
      { error: '[テーブル行] コンテンツは必須項目です。' }
    )
    .min(1, {
      error:
        '[テーブル行] テーブル行のコンテンツはから配列を許可していません。',
    }),
});

/**
 * Tiptapテーブルノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TABLE = z.object({
  type: z.literal('table'),
  content: z
    .array(SCHEMA_TIPTAP_NODE_TABLE_ROW, {
      error:
        '[テーブル] コンテンツは必須項目です。また、テーブル行ノードのみ指定可能です。',
    })
    .min(1, { error: '[テーブル] テーブルのコンテンツは必須項目です。' }),
});

/**
 * Tiptapテーブルフィギュアノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TABLE_FIGURE = z.object({
  type: z.literal('tableFigure'),
  content: z.tuple(
    [SCHEMA_TIPTAP_NODE_TABLE, SCHEMA_TIPTAP_NODE_CAPTION.optional()],
    {
      error:
        '[テーブルフィギュア] テーブル本体は必須項目です。※キャプションは任意で指定可能です。',
    }
  ),
});

/**
 *TiptapYoutubeノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_YOUTUBE = z.object({
  type: z.literal('youtube'),

  attrs: z.object(
    {
      src: z
        .string({ error: '[Youtube] srcは必須項目です。' })
        .min(1, { error: '[Youtube] srcは空を許可していません。' })
        .pipe(
          z.url({
            error: '[Youtube] 有効なURLを指定してください。',
          })
        )
        .refine(
          (value) =>
            /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)(\/|$)/.test(value),
          {
            error: '[Youtube] YouTubeのURLを指定してください。',
          }
        ),
      start: z
        .number({
          error: '[Youtube] startはnumber型で指定してください。',
        })
        .nullable()
        .optional(),
      width: z.union([z.number(), z.string()], {
        error: '[Youtube] widthは必須項目です。',
      }),
      height: z.union([z.number(), z.string()], {
        error: '[Youtube] heightは必須項目です。',
      }),
    },
    {
      error: '[Youtube] attrsは必須項目です。',
    }
  ),
});

/**
 * TiptapYoutubeフィギュアノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE = z.object({
  type: z.literal('youtubeFigure'),

  content: z.tuple([SCHEMA_TIPTAP_NODE_YOUTUBE], {
    error: '[Youtubeフィギュア] コンテンツは必須項目です。',
  }),
});

/**
 * Tiptapキャラクタースピーチノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_CHARACTER_SPEECH = z.object({
  type: z.literal('characterSpeech'),

  attrs: z.object(
    {
      characterIcon: z.object(
        {
          ...SCHEMA_IMAGE_METADATA.shape,
          originalHeight: z.literal(515, {
            error:
              '[キャラクタースピーチ] キャラクターアイコン画像のoriginalHeightは `515` の固定値です。',
          }),
          originalWidth: z.literal(515, {
            error:
              '[キャラクタースピーチ] キャラクターアイコン画像のoriginalWidthは `515` の固定値です。',
          }),
        },
        {
          error: '[キャラクターアイコン] characterIconは必須項目です。',
        }
      ),
      characterName: z
        .string({
          error:
            '[キャラクターアイコン] キャラクター名はstring型でしていしてください。※任意項目です。',
        })
        .nullable()
        .optional(),
      frameColor: z
        .string({
          error:
            '[キャラクターアイコン] フレームカラーはstring型でしていしてください。※任意項目です。',
        })
        .nullable()
        .optional(),
      characterPosition: z.enum(['right', 'left'], {
        error:
          '[キャラクターアイコン] キャラクターポジションは必須項目のため、いずれかを指定してください。enum=[right, left].',
      }),
    },
    { error: '[キャラクタースピーチ] attrsは必須項目です。' }
  ),

  content: z
    .array(SCHEMA_TIPTAP_NODE_PARAGRAPH, {
      error:
        '[キャラクタースピーチ] コンテンツは必須項目です。また、配列要素にはパラグラフノードのみを許可しています。',
    })
    .min(1, {
      error:
        '[キャラクタースピーチ] キャラクタースピーチのコンテンツは空配列を許可していません。',
    }),
});

/**
 * Tiptapチップスノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_TIPS = z.object({
  type: z.literal('tips'),

  content: z
    .array(SCHEMA_TIPTAP_NODE_BLOCK, {
      error:
        '[Tips] コンテンツは必須項目です。また、配列要素にはノードブロックのみを指定してください。',
    })
    .min(1, {
      error: '[Tips] コンテンツは必須項目です。',
    }),
});

/**
 * Tiptapリンクカードノードのスキーマ
 */
const SCHEMA_TIPTAP_NODE_LINK_CARD = z.object({
  type: z.literal('linkCard'),

  attrs: z.object(
    {
      href: z
        .string({ error: '[リンクカード] hrefは必須項目です。' })
        .min(1, { error: '[リンクカード] hrefは空文字を許可していません。' }),
      thumbnail: z.object(
        {
          ...SCHEMA_IMAGE_METADATA.shape,
          originalHeight: z.literal(800, {
            error:
              '[リンクカード] サムネイル画像のoriginalHeightは `800` の固定値です。',
          }),
          originalWidth: z.literal(1200, {
            error:
              '[リンクカード] サムネイル画像のoriginalWidthは `1200` の固定値です。',
          }),
        },
        {
          error: '[リンクカード] thumbnailは必須項目です。',
        }
      ),
      title: z
        .string({
          error:
            '[リンクカード] タイトルはstring型で指定してください。※任意項目です。',
        })
        .nullable()
        .optional(),
      description: z
        .string({
          error:
            '[リンクカード] タイトルはstring型で指定してください。※任意項目です。',
        })
        .nullable()
        .optional(),
      target: z.enum(TARGETS, {
        error: `[リンクカード] targetに不正な値が指定されました。enum=[${TARGETS.join(',')}].`,
      }),
    },
    { error: '[リンクカード] コンテンツは必須項目です。' }
  ),
});
