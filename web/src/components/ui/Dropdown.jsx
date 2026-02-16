import { useState, useRef, useEffect } from 'react';

export default function Dropdown({ trigger, items = [], position = 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const positionClasses = {
    left: 'left-0',
    right: 'right-0',
  };

  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger}</div>
      {open && (
        <div
          className={`
            absolute top-full mt-2 ${positionClasses[position] || 'right-0'}
            min-w-[200px] bg-white rounded-xl shadow-hover border border-border
            py-2 z-50 animate-slideDown
          `}
        >
          {items.map((item, i) =>
            item.divider ? (
              <hr key={i} className="my-2 border-border" />
            ) : (
              <button
                key={i}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-dark hover:bg-gray-50 transition-colors text-left"
              >
                {item.icon && <item.icon className="h-4 w-4 text-bodytext" />}
                <span>{item.label}</span>
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
