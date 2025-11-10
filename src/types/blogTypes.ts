/* eslint-disable prettier/prettier */

export type ArticleType = {
  id: number;
  title: string;
  content: string;
  images: { id: number; image: string; content_type: string }[];
};

export type EditorBlock =
  | {
      id: string;
      type: 'header';
      data: {
        text: string;
        level: 1 | 2 | 3 | 4 | 5 | 6;
      };
    }
  | {
      id: string;
      type: 'paragraph';
      data: {
        text: string;
      };
    }
  | {
      id: string;
      type: 'list';
      data: {
        style: 'unordered' | 'ordered';
        items: { content: string }[];
      };
    }
  | {
      id: string;
      type: 'marker';
      data: Record<string, unknown>;
    };

export interface EditorContent {
  blocks: EditorBlock[];
}
