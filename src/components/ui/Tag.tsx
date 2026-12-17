import type { ReactNode } from 'react';

export type TagTone = 'neutral' | 'blue' | 'success' | 'warning' | 'orange' | 'inverse';

interface TagProps {
  tone?: TagTone;
  children: ReactNode;
}

export function Tag({ tone = 'neutral', children }: TagProps) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
