'use client';

import { CalendarColor, CALENDAR_COLORS } from './types';

interface ColorPickerProps {
  value: CalendarColor;
  onChange: (color: CalendarColor) => void;
  label?: string;
}

const colors: CalendarColor[] = [
  'red', 'orange', 'amber', 'yellow', 'lime',
  'green', 'teal', 'cyan', 'sky', 'blue',
  'indigo', 'violet', 'purple', 'pink', 'rose',
];

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className={`
              w-7 h-7 rounded-full transition-all
              ${value === color ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-110'}
            `}
            style={{ backgroundColor: CALENDAR_COLORS[color] }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}
