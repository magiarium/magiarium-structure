import { JSONContent } from '@tiptap/core';
import { ExtractedResource } from './type';
export declare const extractTiptapResources: (tiptapJson: JSONContent, parentPath?: string) => ExtractedResource[];
