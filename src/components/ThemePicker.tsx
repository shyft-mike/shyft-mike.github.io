import { Window } from '@bruceblay/materia-ui';
import { Check, ChevronDown, Palette } from 'lucide-react';
import { useState } from 'react';
import { themeOptions, useTheme } from '../effects/useTheme';

export function ThemePicker() {
  const [theme, setTheme] = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="theme-area">
      <button
        className="theme-label"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Palette size={17} /> Interface theme <ChevronDown size={16} />
      </button>
      {open && (
        <Window compact className="theme-options" aria-label="Interface theme">
          {themeOptions.map(({ id, label }) => (
            <button
              key={id}
              className={`theme-choice ${id}`}
              onClick={() => {
                setTheme(id);
                setOpen(false);
              }}
              aria-pressed={theme === id}
            >
              <span className="theme-dot" />
              {label}
              {theme === id && <Check size={15} />}
            </button>
          ))}
        </Window>
      )}
    </div>
  );
}
