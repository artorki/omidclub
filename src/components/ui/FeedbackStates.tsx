import { AlertTriangle, Inbox } from 'lucide-react';
import { Button } from './Button';

export function LoadingState({ rows = 3 }: { rows?: number }) {
  return (
    <div
      className="stack-4"
      role="status"
      aria-live="polite"
      aria-label="در حال بارگذاری اطلاعات"
    >
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          style={{
            paddingBlock: 'var(--space-5)',
            borderBlockEnd: '1px solid var(--color-border-subtle)',
            display: 'grid',
            gap: 'var(--space-3)',
          }}
        >
          <div className="skeleton-line" style={{ width: '32%' }} />
          <div className="skeleton-line" style={{ width: '74%', height: '22px' }} />
          <div className="skeleton-line" style={{ width: '55%' }} />
        </div>
      ))}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="state-box" role="status">
      <Inbox size={24} strokeWidth={1.75} color="var(--color-brand-blue)" aria-hidden="true" />
      <h3 className="type-h3">{title}</h3>
      <p className="type-sm" style={{ maxInlineSize: '52ch' }}>
        {description}
      </p>
      {actionLabel && onAction ? (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'دریافت اطلاعات ناموفق بود',
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="state-box" role="alert">
      <AlertTriangle
        size={24}
        strokeWidth={1.75}
        color="var(--color-accent-orange-ink)"
        aria-hidden="true"
      />
      <h3 className="type-h3">{title}</h3>
      <p className="type-sm" style={{ maxInlineSize: '52ch' }}>
        {message}
      </p>
      {onRetry ? (
        <Button variant="primary" size="sm" onClick={onRetry}>
          تلاش مجدد
        </Button>
      ) : null}
    </div>
  );
}
