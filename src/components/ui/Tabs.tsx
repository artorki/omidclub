interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface FilterTabsProps<T extends string> {
  ariaLabel: string;
  items: TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
}

export function FilterTabs<T extends string>({
  ariaLabel,
  items,
  value,
  onChange,
}: FilterTabsProps<T>) {
  return (
    <div className="filter-bar" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={selected}
            className="filter-tab"
            onClick={() => onChange(item.value)}
          >
            {item.label}
            {typeof item.count === 'number' ? ` (${item.count})` : ''}
          </button>
        );
      })}
    </div>
  );
}
