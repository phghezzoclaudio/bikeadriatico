export type Block =
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "image";
      src?: string;
      alt?: string;
    }
  | {
      type: "list";
      items?: string[];
    };
