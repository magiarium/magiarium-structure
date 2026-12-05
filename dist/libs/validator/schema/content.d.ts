export declare const SCHEMA_BLOG_ITEM: import("zod").ZodObject<{
    itemId: import("zod").ZodString;
    itemState: import("zod").ZodEnum<{
        draft: "draft";
        public: "public";
    }>;
    title: import("zod").ZodString;
    author: import("zod").ZodString;
    description: import("zod").ZodString;
    thumbnailImage: import("zod").ZodObject<{
        originalHeight: import("zod").ZodLiteral<515>;
        originalWidth: import("zod").ZodLiteral<515>;
        src: import("zod").ZodString;
        title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
        alt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
        uploadedAt: import("zod").ZodString;
    }, import("zod/v4/core").$strip>;
    ogpImage: import("zod").ZodObject<{
        originalHeight: import("zod").ZodLiteral<630>;
        originalWidth: import("zod").ZodLiteral<1200>;
        src: import("zod").ZodString;
        title: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
        alt: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
        uploadedAt: import("zod").ZodString;
    }, import("zod/v4/core").$strip>;
    createdAt: import("zod").ZodString;
    updatedAt: import("zod").ZodString;
    publishedAt: import("zod").ZodString;
    viewCount: import("zod").ZodNumber;
    itemType: import("zod").ZodLiteral<"blog">;
    searchKey: import("zod").ZodObject<{
        category: import("zod").ZodArray<import("zod").ZodString>;
        tag: import("zod").ZodArray<import("zod").ZodString>;
    }, import("zod/v4/core").$strip>;
    content: import("zod").ZodType<unknown, unknown, import("zod/v4/core").$ZodTypeInternals<unknown, unknown>>;
}, import("zod/v4/core").$strip>;
