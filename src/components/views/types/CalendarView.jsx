import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function CalendarView({
  view,
  data,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState(view?.config?.view || 'month');

  const dateField = view?.config?.dateField || 'dueDate';
  const colorBy = view?.config?.colorBy || 'status';

  // Get items grouped by date
  const itemsByDate = useMemo(() => {
    const map = new Map();

    data.forEach(item => {
      const dateValue = item.values?.[dateField] || item[dateField];
      if (!dateValue) return;

      const date = new Date(dateValue);
      const key = date.toDateString();

      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key).push(item);
    });

    return map;
  }, [data, dateField]);

  // Get calendar days
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // First day of month
    const firstDay = new Date(year, month, 1);
    // Last day of month
    const lastDay = new Date(year, month + 1, 0);

    // Start from previous Sunday
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const current = new Date(startDate);

    // Generate 6 weeks
    for (let i = 0; i < 42; i++) {
      days.push({
        date: new Date(current),
        isCurrentMonth: current.getMonth() === month,
        isToday: current.toDateString() === new Date().toDateString(),
        items: itemsByDate.get(current.toDateString()) || [],
      });
      current.setDate(current.getDate() + 1);
    }

    return days;
  }, [currentDate, itemsByDate]);

  // Navigation
  const goToPrevious = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      if (viewMode === 'month') {
        next.setMonth(next.getMonth() - 1);
      } else {
        next.setDate(next.getDate() - 7);
      }
      return next;
    });
  };

  const goToNext = () => {
    setCurrentDate(prev => {
      const next = new Date(prev);
      if (viewMode === 'month') {
        next.setMonth(next.getMonth() + 1);
      } else {
        next.setDate(next.getDate() + 7);
      }
      return next;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get color for item
  const getItemColor = (item) => {
    if (colorBy === 'status' && artifactType?.statusWorkflow) {
      const statusDef = artifactType.statusWorkflow.find(s => s.id === item.status);
      return statusDef?.color || '#6B7280';
    }
    return artifactType?.color || '#3B82F6';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button
            onClick={goToPrevious}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-semibold text-slate-900 min-w-[200px] text-center">
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button
            onClick={goToNext}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="px-3 py-1.5 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
          >
            Today
          </button>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'month' ? 'bg-white shadow-sm text-slate-900' : 'text-gray-600'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'week' ? 'bg-white shadow-sm text-slate-900' : 'text-gray-600'
              }`}
            >
              Week
            </button>
          </div>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-200">
        {DAYS.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-medium text-gray-500 uppercase"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {calendarDays.slice(0, viewMode === 'week' ? 7 : 42).map((day, index) => (
          <div
            key={index}
            className={`min-h-[120px] border-b border-r border-gray-100 p-1 ${
              !day.isCurrentMonth ? 'bg-gray-50' : ''
            } ${day.isToday ? 'bg-primary-50' : ''}`}
          >
            {/* Date number */}
            <div className={`text-sm font-medium mb-1 ${
              day.isToday
                ? 'w-7 h-7 flex items-center justify-center bg-primary-500 text-white rounded-full'
                : day.isCurrentMonth
                  ? 'text-slate-700'
                  : 'text-gray-400'
            }`}>
              {day.date.getDate()}
            </div>

            {/* Items */}
            <div className="space-y-1">
              {day.items.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onArtifactClick?.(item)}
                  className="px-1.5 py-0.5 rounded text-xs truncate cursor-pointer hover:opacity-80 transition-opacity"
                  style={{
                    backgroundColor: `${getItemColor(item)}20`,
                    color: getItemColor(item),
                    borderLeft: `2px solid ${getItemColor(item)}`,
                  }}
                  title={item.values?.title}
                >
                  {item.values?.title || 'Untitled'}
                </div>
              ))}
              {day.items.length > 3 && (
                <div className="text-xs text-gray-400 px-1">
                  +{day.items.length - 3} more
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CalendarView;
