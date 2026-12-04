import { useEffect, useRef, useState } from 'react';

import { autoUpdate, flip, offset, useFloating } from '@floating-ui/react';

import * as SC from './styles';

interface ColumnDef {
  id: string;
  label: string;
}

interface Props {
  columns: ColumnDef[];
  visibility: Record<string, boolean>;
  onToggle: (id: string) => void;
}

export function ColumnPicker({ columns, visibility, onToggle }: Props) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const { refs, floatingStyles } = useFloating({
    placement: 'bottom-end',
    whileElementsMounted: autoUpdate,
    middleware: [offset(6), flip()],
  });

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const refEl = refs.reference.current;
      const refNode = refEl && 'contains' in refEl ? (refEl as Element) : null;
      if (!refNode?.contains(target) && !panelRef.current?.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open, refs.reference]);

  const hiddenCount = columns.filter((c) => !visibility[c.id]).length;

  return (
    <>
      <SC.Trigger
        ref={refs.setReference}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox">
        Columns{hiddenCount > 0 ? ` (${hiddenCount} hidden)` : ''}
      </SC.Trigger>

      {open && (
        <SC.Panel ref={(el) => { panelRef.current = el; refs.setFloating(el); }} style={floatingStyles}>
          <SC.PanelHeader>Toggle columns</SC.PanelHeader>
          {columns.map((col) => (
            <SC.Item key={col.id}>
              <SC.Checkbox
                checked={visibility[col.id] !== false}
                onChange={() => onToggle(col.id)}
              />
              {col.label}
            </SC.Item>
          ))}
        </SC.Panel>
      )}
    </>
  );
}
