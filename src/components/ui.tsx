import {
  Badge,
  Button,
  Window,
  type ButtonProps,
  type WindowProps,
} from '@bruceblay/materia-ui';
import type { ReactNode } from 'react';

export function Panel({ className = '', ...props }: WindowProps) {
  return <Window className={`panel ${className}`} {...props} />;
}

export function PortfolioButton(props: ButtonProps) {
  return <Button sound={false} {...props} />;
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <Badge className="tag" key={item}>
          {item}
        </Badge>
      ))}
    </div>
  );
}

interface SectionHeadingProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeading({
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

interface ExternalLinkProps {
  url: string;
  children: ReactNode;
  className?: string;
}

export function ExternalLink({
  url,
  children,
  className = '',
}: ExternalLinkProps) {
  return (
    <a
      className={`link-button ${className}`}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
