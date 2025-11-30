'use client';

interface EventCardProps {
  id: string;
  title: string;
  date: Date;
  time?: string;
  location?: string;
  color: string;
  calendarName?: string;
  onClick?: () => void;
}

export function EventCard({
  title,
  date,
  time,
  location,
  color,
  calendarName,
  onClick,
}: EventCardProps) {
  const formattedDate = new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(date);

  return (
    <button
      onClick={onClick}
      className="w-full text-left p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-sm transition-all"
    >
      <div className="flex items-start gap-3">
        {/* Color Indicator */}
        <div
          className="w-1 h-full min-h-[60px] rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className="font-medium text-gray-900 dark:text-white truncate">
            {title}
          </h3>
          
          {/* Date & Time */}
          <p className="text-sm text-gray-500 mt-1">
            {formattedDate}
            {time && <span className="ml-2">{time}</span>}
          </p>
          
          {/* Location */}
          {location && (
            <p className="text-sm text-gray-400 mt-1 flex items-center gap-1">
              <LocationIcon />
              <span className="truncate">{location}</span>
            </p>
          )}
          
          {/* Calendar Name */}
          {calendarName && (
            <div className="mt-2 flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-xs text-gray-400">{calendarName}</span>
            </div>
          )}
        </div>
      </div>
    </button>
  );
}

function LocationIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
