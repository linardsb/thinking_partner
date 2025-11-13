import { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export default function Card({
  children,
  interactive = false,
  className = '',
  ...props
}: CardProps) {
  const cardClass = interactive ? 'card-interactive' : 'card';

  return (
    <div className={`${cardClass} ${className}`} {...props}>
      {children}
    </div>
  );
}
