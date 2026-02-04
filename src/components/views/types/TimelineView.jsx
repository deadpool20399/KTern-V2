import { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

const ZOOM_LEVELS = ['week', 'month', 'quarter'];
const DAY_WIDTH = { week: 40, month: 12, quarter: 4 };

function TimelineView({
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
  const containerRef = useRef(null);
  const [zoomLevel, setZoomLevel] = useState(view?.config?.zoomLevel || 'month');
  const [scrollPosition, setScrollPosition] = useState(0);

  const startDateField = view?.config?.startDateField || 'startDate';
  const endDateField = view?.config?.endDateField || 'dueDate';

  // Filter items that have dates
  const itemsWithDates = useMemo(() => {
    return data.filter(item => {
      const endDate = item.values?.[endDateField] || item[endDateField];
      return endDate;
    }).map(item => {
      const startDate = item.values?.[startDateField] || item[startDateField];
      const endDate = item.values?.[endDateField] || item[endDateField];
      return {
        ...item,
        startDate: startDate ? new Date(startDate) : new Date(endDate),
        endDate: new Date(endDate),
      };
    }).sort((a, b) => a.startDate - b.startDate);
  }, [data, startDateField, endDateField]);

  // Calculate date range
  const dateRange = useMemo(() => {
    if (itemsWithDates.length === 0) {
      const now = new Date();
      return {
        start: new Date(now.getFullYear(), now.getMonth(), 1),
        end: new Date(now.getFullYear(), now.getMonth() + 3, 0),
      };
    }

    const minDate = new Date(Math.min(...itemsWithDates.map(i => i.startDate)));
    const maxDate = new Date(Math.max(...itemsWithDates.map(i => i.endDate)));

    // Add padding
    minDate.setDate(minDate.getDate() - 7);
    maxDate.setDate(maxDate.getDate() + 7);

    return { start: minDate, end: maxDate };
  }, [itemsWithDates]);

  // Generate header dates
  const headerDates = useMemo(() => {
    const dates = [];
    const current = new Date(dateRange.start);

    while (current <= dateRange.end) {
      if (zoomLevel === 'week') {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
      } else if (zoomLevel === 'month') {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
      } else {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 7);
      }
    }

    return dates;
  }, [dateRange, zoomLevel]);

  // Get months for header
  const months = useMemo(() => {
    const monthMap = new Map();
    headerDates.forEach((date, index) => {
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      if (!monthMap.has(monthKey)) {
        monthMap.set(monthKey, {
          name: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          startIndex: index,
          days: 0,
        });
      }
      monthMap.get(monthKey).days++;
    });
    return Array.from(monthMap.values());
  }, [headerDates]);

  const dayWidth = DAY_WIDTH[zoomLevel];
  const totalWidth = headerDates.length * dayWidth;

  // Calculate bar position
  const getBarStyle = (item) => {
    const startDiff = Math.floor((item.startDate - dateRange.start) / (1000 * 60 * 60 * 24));
    const duration = Math.max(1, Math.ceil((item.endDate - item.startDate) / (1000 * 60 * 60 * 24)));

    return {
      left: `${startDiff * dayWidth}px`,
      width: `${duration * dayWidth}px`,
    };
  };

  // Get status color
  const getStatusColor = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.color || '#6B7280';
  };

  // Navigate
  const scrollBy = (days) => {
    if (containerRef.current) {
      containerRef.current.scrollLeft += days * dayWidth;
    }
  };

  const scrollToToday = () => {
    if (containerRef.current) {
      const today = new Date();
      const daysDiff = Math.floor((today - dateRange.start) / (1000 * 60 * 60 * 24));
      containerRef.current.scrollLeft = (daysDiff - 5) * dayWidth;
    }
  };

  // Zoom
  const changeZoom = (direction) => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoomLevel);
    const newIndex = direction === 'in'
      ? Math.max(0, currentIndex - 1)
      : Math.min(ZOOM_LEVELS.length - 1, currentIndex + 1);
    setZoomLevel(ZOOM_LEVELS[newIndex]);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollBy(-7)}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={scrollToToday}
            className="px-3 py-1 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded transition-colors"
          >
            Today
          </button>
          <button
            onClick={() => scrollBy(7)}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => changeZoom('in')}
            disabled={zoomLevel === 'week'}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors disabled:opacity-50"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <span className="text-sm text-gray-600 capitalize">{zoomLevel}</span>
          <button
            onClick={() => changeZoom('out')}
            disabled={zoomLevel === 'quarter'}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors disabled:opacity-50"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Task list */}
        <div className="w-64 flex-shrink-0 border-r border-gray-200">
          {/* Header */}
          <div className="h-16 border-b border-gray-200 bg-gray-50 flex items-end p-2">
            <span className="text-xs font-medium text-gray-500 uppercase">Tasks</span>
          </div>

          {/* Task rows */}
          <div>
            {itemsWithDates.map((item) => (
              <div
                key={item.id}
                className="h-10 border-b border-gray-100 flex items-center px-3 hover:bg-gray-50 cursor-pointer"
                onClick={() => onArtifactClick?.(item)}
              >
                <span className="text-xs font-mono text-gray-400 mr-2">{item.id}</span>
                <span className="text-sm text-slate-700 truncate">
                  {item.values?.title || 'Untitled'}
                </span>
              </div>
            ))}
            {itemsWithDates.length === 0 && (
              <div className="h-20 flex items-center justify-center text-sm text-gray-400">
                No items with dates
              </div>
            )}
          </div>
        </div>

        {/* Timeline area */}
        <div className="flex-1 overflow-x-auto" ref={containerRef}>
          <div style={{ width: `${totalWidth}px`, minWidth: '100%' }}>
            {/* Month header */}
            <div className="h-8 border-b border-gray-200 bg-gray-50 flex">
              {months.map((month, i) => (
                <div
                  key={i}
                  className="border-r border-gray-200 flex items-center justify-center text-xs font-medium text-gray-600"
                  style={{ width: `${month.days * dayWidth}px` }}
                >
                  {month.name}
                </div>
              ))}
            </div>

            {/* Day header */}
            <div className="h-8 border-b border-gray-200 bg-gray-50 flex">
              {headerDates.map((date, i) => {
                const isToday = date.toDateString() === new Date().toDateString();
                const isWeekend = date.getDay() === 0 || date.getDay() === 6;
                return (
                  <div
                    key={i}
                    className={`flex-shrink-0 border-r border-gray-100 flex items-center justify-center text-xs ${
                      isToday ? 'bg-primary-100 text-primary-700 font-bold' :
                      isWeekend ? 'bg-gray-100 text-gray-400' : 'text-gray-500'
                    }`}
                    style={{ width: `${dayWidth}px` }}
                  >
                    {zoomLevel === 'week' || zoomLevel === 'month' ? date.getDate() : ''}
                  </div>
                );
              })}
            </div>

            {/* Task bars */}
            <div className="relative">
              {/* Today line */}
              {(() => {
                const today = new Date();
                if (today >= dateRange.start && today <= dateRange.end) {
                  const daysDiff = Math.floor((today - dateRange.start) / (1000 * 60 * 60 * 24));
                  return (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                      style={{ left: `${daysDiff * dayWidth + dayWidth / 2}px` }}
                    />
                  );
                }
                return null;
              })()}

              {itemsWithDates.map((item, index) => (
                <div
                  key={item.id}
                  className="h-10 border-b border-gray-100 relative"
                >
                  <div
                    className="absolute top-2 h-6 rounded cursor-pointer hover:opacity-80 transition-opacity flex items-center px-2"
                    style={{
                      ...getBarStyle(item),
                      backgroundColor: getStatusColor(item.status),
                    }}
                    onClick={() => onArtifactClick?.(item)}
                    title={item.values?.title}
                  >
                    <span className="text-xs text-white truncate font-medium">
                      {item.values?.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimelineView;
