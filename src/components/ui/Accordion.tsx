import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FaqItem } from '../../types/domain';

interface AccordionProps {
  items: FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="border-top-hairline">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `acc-panel-${item.id}`;
        const triggerId = `acc-trigger-${item.id}`;

        return (
          <div key={item.id} className="accordion-item">
            <h3>
              <button
                id={triggerId}
                type="button"
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{item.question}</span>
                {isOpen ? (
                  <Minus size={18} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </h3>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="accordion-panel"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
