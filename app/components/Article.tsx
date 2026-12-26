export interface ArticleProps {
  title: string;
  author: string;
  year: number;
  link: string;
}

export default function Article(props: ArticleProps) {
  return (
    <a
      href={props.link}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:bg-surface-hover transition-colors duration-100"
    >
      <div className=" border-b-1 border-border-default p-4">
        <p>{props.title}</p>
        <p className="text-sm text-text-muted mt-1">
          {props.author} · {props.year}
        </p>
      </div>
    </a>
  );
}
