import { SCHEMA_BLOG_ITEM_METADATA } from './metadata';
import { SCHEMA_TIPTAP_CONTENT } from './tiptap';
export const SCHEMA_BLOG_ITEM = SCHEMA_BLOG_ITEM_METADATA.extend({
    content: SCHEMA_TIPTAP_CONTENT,
});
