export type BlogAuthor = {
  name: string;
  role: string;
  avatar: string;
  bio: string;
};

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; id: string; text: string }
  | { type: 'quote'; text: string; author?: string }
  | {
      type: 'table';
      title: string;
      columns: string[];
      rows: { cells: string[]; rating?: number }[];
    }
  | { type: 'checklist'; title: string; items: string[] }
  | { type: 'image'; src: string; caption: string }
  | { type: 'tip'; title: string; text: string }
  | { type: 'faq'; title: string; items: { question: string; answer: string }[] };

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  cover: string;
  coverCaption: string;
  author: BlogAuthor;
  date: string;
  readTime: number;
  views: number;
  tags: string[];
  featured?: boolean;
  content: ArticleBlock[];
};

export type BlogComment = {
  id: string;
  name: string;
  avatar: string;
  date: string;
  text: string;
  likes: number;
};
