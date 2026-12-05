import z from 'zod';
export declare const SCHEMA_BLOG_ITEM_METADATA: z.ZodObject<{
    itemId: z.ZodString;
    itemState: z.ZodEnum<{
        draft: "draft";
        public: "public";
    }>;
    title: z.ZodString;
    author: z.ZodString;
    description: z.ZodString;
    thumbnailImage: z.ZodObject<{
        originalHeight: z.ZodLiteral<515>;
        originalWidth: z.ZodLiteral<515>;
        src: z.ZodString;
        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        uploadedAt: z.ZodString;
    }, z.core.$strip>;
    ogpImage: z.ZodObject<{
        originalHeight: z.ZodLiteral<630>;
        originalWidth: z.ZodLiteral<1200>;
        src: z.ZodString;
        title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        alt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        uploadedAt: z.ZodString;
    }, z.core.$strip>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
    publishedAt: z.ZodString;
    viewCount: z.ZodNumber;
    itemType: z.ZodLiteral<"blog">;
    searchKey: z.ZodObject<{
        category: z.ZodArray<z.ZodString>;
        tag: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
