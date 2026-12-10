import z from 'zod';
/**
 * Tiptapコンテンツのスキーマ
 */
export declare const SCHEMA_TIPTAP_CONTENT: z.ZodType;
/**
 * Tiptapマークのスキーマ
 */
export declare const SCHEMA_TIPTAP_MARK: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"bold">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"italic">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"strike">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"code">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"underline">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"highlight">;
    attrs: z.ZodObject<{
        color: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"rubyText">;
    attrs: z.ZodObject<{
        rt: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"inlineQuote">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"color">;
    attrs: z.ZodObject<{
        color: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"kbd">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"textStyle">;
    attrs: z.ZodOptional<z.ZodObject<{
        color: z.ZodOptional<z.ZodString>;
        backgroundColor: z.ZodOptional<z.ZodString>;
        fontFamily: z.ZodOptional<z.ZodString>;
        fontSize: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"inlineLink">;
    attrs: z.ZodObject<{
        href: z.ZodString;
        target: z.ZodEnum<{
            _self: "_self";
            _parent: "_parent";
            _top: "_top";
            _blank: "_blank";
        }>;
        rel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        class: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        icon: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            src: z.ZodString;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            uploadedAt: z.ZodString;
            originalHeight: z.ZodLiteral<32>;
            originalWidth: z.ZodLiteral<32>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
}, z.core.$strip>], "type">;
/**
 * Tiptapパラグラフノードのスキーマ
 */
export declare const SCHEMA_TIPTAP_NODE_PARAGRAPH: z.ZodObject<{
    type: z.ZodLiteral<"paragraph">;
    attrs: z.ZodOptional<z.ZodObject<{
        textAlign: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            left: "left";
            center: "center";
            right: "right";
            justify: "justify";
        }>>>;
    }, z.core.$strip>>;
    content: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"text">;
        text: z.ZodString;
        marks: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"bold">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"italic">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"strike">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"code">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"underline">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"highlight">;
            attrs: z.ZodObject<{
                color: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"rubyText">;
            attrs: z.ZodObject<{
                rt: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"inlineQuote">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"color">;
            attrs: z.ZodObject<{
                color: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"kbd">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"textStyle">;
            attrs: z.ZodOptional<z.ZodObject<{
                color: z.ZodOptional<z.ZodString>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                fontFamily: z.ZodOptional<z.ZodString>;
                fontSize: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"inlineLink">;
            attrs: z.ZodObject<{
                href: z.ZodString;
                target: z.ZodEnum<{
                    _self: "_self";
                    _parent: "_parent";
                    _top: "_top";
                    _blank: "_blank";
                }>;
                rel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                class: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                icon: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    src: z.ZodString;
                    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    uploadedAt: z.ZodString;
                    originalHeight: z.ZodLiteral<32>;
                    originalWidth: z.ZodLiteral<32>;
                }, z.core.$strip>>>;
            }, z.core.$strip>;
        }, z.core.$strip>], "type">>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"hardBreak">;
        marks: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"bold">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"italic">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"strike">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"code">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"underline">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"highlight">;
            attrs: z.ZodObject<{
                color: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"rubyText">;
            attrs: z.ZodObject<{
                rt: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"inlineQuote">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"color">;
            attrs: z.ZodObject<{
                color: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"kbd">;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"textStyle">;
            attrs: z.ZodOptional<z.ZodObject<{
                color: z.ZodOptional<z.ZodString>;
                backgroundColor: z.ZodOptional<z.ZodString>;
                fontFamily: z.ZodOptional<z.ZodString>;
                fontSize: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"inlineLink">;
            attrs: z.ZodObject<{
                href: z.ZodString;
                target: z.ZodEnum<{
                    _self: "_self";
                    _parent: "_parent";
                    _top: "_top";
                    _blank: "_blank";
                }>;
                rel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                class: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                icon: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    src: z.ZodString;
                    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    uploadedAt: z.ZodString;
                    originalHeight: z.ZodLiteral<32>;
                    originalWidth: z.ZodLiteral<32>;
                }, z.core.$strip>>>;
            }, z.core.$strip>;
        }, z.core.$strip>], "type">>>;
    }, z.core.$strip>], "type">>>;
}, z.core.$strip>;
/**
 * 画像フィギュアノードのスキーマ
 */
export declare const SCHEMA_TIPTAP_NODE_IMAGE_FIGURE: z.ZodObject<{
    type: z.ZodLiteral<"imageFigure">;
    content: z.ZodTuple<[z.ZodObject<{
        type: z.ZodLiteral<"image">;
        attrs: z.ZodObject<{
            width: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            height: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            src: z.ZodString;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            originalHeight: z.ZodNumber;
            originalWidth: z.ZodNumber;
            uploadedAt: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodOptional<z.ZodOptional<z.ZodNullable<z.ZodObject<{
        type: z.ZodLiteral<"caption">;
        attrs: z.ZodObject<{
            captionSide: z.ZodEnum<{
                bottom: "bottom";
                top: "top";
            }>;
        }, z.core.$strip>;
        content: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"text">;
            text: z.ZodString;
            marks: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                type: z.ZodLiteral<"bold">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"italic">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"strike">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"code">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"underline">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"highlight">;
                attrs: z.ZodObject<{
                    color: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"rubyText">;
                attrs: z.ZodObject<{
                    rt: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"inlineQuote">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"color">;
                attrs: z.ZodObject<{
                    color: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"kbd">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"textStyle">;
                attrs: z.ZodOptional<z.ZodObject<{
                    color: z.ZodOptional<z.ZodString>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    fontFamily: z.ZodOptional<z.ZodString>;
                    fontSize: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"inlineLink">;
                attrs: z.ZodObject<{
                    href: z.ZodString;
                    target: z.ZodEnum<{
                        _self: "_self";
                        _parent: "_parent";
                        _top: "_top";
                        _blank: "_blank";
                    }>;
                    rel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    class: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    icon: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        src: z.ZodString;
                        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        uploadedAt: z.ZodString;
                        originalHeight: z.ZodLiteral<32>;
                        originalWidth: z.ZodLiteral<32>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>;
            }, z.core.$strip>], "type">>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"hardBreak">;
            marks: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                type: z.ZodLiteral<"bold">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"italic">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"strike">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"code">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"underline">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"highlight">;
                attrs: z.ZodObject<{
                    color: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"rubyText">;
                attrs: z.ZodObject<{
                    rt: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"inlineQuote">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"color">;
                attrs: z.ZodObject<{
                    color: z.ZodString;
                }, z.core.$strip>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"kbd">;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"textStyle">;
                attrs: z.ZodOptional<z.ZodObject<{
                    color: z.ZodOptional<z.ZodString>;
                    backgroundColor: z.ZodOptional<z.ZodString>;
                    fontFamily: z.ZodOptional<z.ZodString>;
                    fontSize: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<"inlineLink">;
                attrs: z.ZodObject<{
                    href: z.ZodString;
                    target: z.ZodEnum<{
                        _self: "_self";
                        _parent: "_parent";
                        _top: "_top";
                        _blank: "_blank";
                    }>;
                    rel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    class: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    icon: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        src: z.ZodString;
                        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        uploadedAt: z.ZodString;
                        originalHeight: z.ZodLiteral<32>;
                        originalWidth: z.ZodLiteral<32>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>;
            }, z.core.$strip>], "type">>>;
        }, z.core.$strip>], "type">>>>;
    }, z.core.$strip>>>>], null>;
}, z.core.$strip>;
/**
 * TiptapYoutubeフィギュアノードのスキーマ
 */
export declare const SCHEMA_TIPTAP_NODE_YOUTUBE_FIGURE: z.ZodObject<{
    type: z.ZodLiteral<"youtubeFigure">;
    content: z.ZodTuple<[z.ZodObject<{
        type: z.ZodLiteral<"youtube">;
        attrs: z.ZodObject<{
            src: z.ZodPipe<z.ZodString, z.ZodURL>;
            start: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            width: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
            height: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
        }, z.core.$strip>;
    }, z.core.$strip>], null>;
}, z.core.$strip>;
/**
 * Tiptapリンクカードノードのスキーマ
 */
export declare const SCHEMA_TIPTAP_NODE_LINK_CARD: z.ZodObject<{
    type: z.ZodLiteral<"linkCard">;
    attrs: z.ZodObject<{
        href: z.ZodString;
        thumbnail: z.ZodObject<{
            src: z.ZodString;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            originalHeight: z.ZodNumber;
            originalWidth: z.ZodNumber;
            uploadedAt: z.ZodString;
        }, z.core.$strip>;
        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        target: z.ZodEnum<{
            _self: "_self";
            _parent: "_parent";
            _top: "_top";
            _blank: "_blank";
        }>;
    }, z.core.$strip>;
}, z.core.$strip>;
