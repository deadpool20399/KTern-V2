import { useState } from 'react';
import { Calendar, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import TimelineEvent from '../components/timeline/TimelineEvent';
import { timelinePhases, timelineEvents, projectInfo } from '../data/mockData';

const eventTypes = ['milestone', 'interview', 'decision'];

function Timeline() {
  const [selectedMonth, setSelectedMonth] = useState(projectInfo.currentMonth);
  const [activeFilters, setActiveFilters] = useState([]);

  const toggleFilter = (type) => {
    setActiveFilters(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const filteredEvents = timelineEvents.filter(event => {
    if (activeFilters.length > 0 && !activeFilters.includes(event.type)) {
      return false;
    }
    return true;
  });

  const getPhasePosition = (phase) => {
    const totalMonths = 18;
    const start = ((phase.startMonth - 1) / totalMonths) * 100;
    const width = ((phase.endMonth - phase.startMonth) / totalMonths) * 100;
    return { start, width };
  };

  const getPhaseColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success-500';
      case 'in-progress':
        return 'bg-primary-500';
      case 'upcoming':
        return 'bg-gray-200';
      default:
        return 'bg-gray-200';
    }
  };

  const currentPosition = ((selectedMonth - 1) / 18) * 100;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Project Timeline</h1>
        <p className="text-gray-500 mt-1">
          Track milestones, interviews, and key decisions
        </p>
      </div>

      {/* Phase Progress Bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Project Phases</h2>

        {/* Phase Bars */}
        <div className="relative h-12 mb-4">
          {timelinePhases.map(phase => {
            const { start, width } = getPhasePosition(phase);
            return (
              <div
                key={phase.id}
                className={`absolute h-10 rounded-lg flex items-center justify-center text-xs font-medium text-white ${getPhaseColor(phase.status)}`}
                style={{
                  left: `${start}%`,
                  width: `${width}%`,
                }}
              >
                {phase.name}
              </div>
            );
          })}

          {/* Current Position Marker */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-red-500 rounded-full z-10"
            style={{ left: `${currentPosition}%` }}
          >
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-red-600">
              Month {selectedMonth}
            </div>
          </div>
        </div>

        {/* Month Labels */}
        <div className="flex justify-between text-xs text-gray-400 mt-8 px-1">
          {[1, 3, 6, 9, 12, 15, 18].map(month => (
            <span key={month}>M{month}</span>
          ))}
        </div>
      </div>

      {/* Time Slider */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary-500" />
            Time Travel
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedMonth(Math.max(1, selectedMonth - 1))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <span className="text-sm font-medium text-slate-900 w-20 text-center">
              Month {selectedMonth}
            </span>
            <button
              onClick={() => setSelectedMonth(Math.min(18, selectedMonth + 1))}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        <input
          type="range"
          min="1"
          max="18"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
        />
        <p className="text-sm text-gray-500 mt-2">
          Slide to explore project state at different points in time
        </p>
      </div>

      {/* Filters and Timeline */}
      <div className="flex gap-6">
        {/* Filters */}
        <div className="w-48 flex-shrink-0">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 sticky top-6">
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              Filter Events
            </h3>
            <div className="space-y-2">
              {eventTypes.map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeFilters.length === 0 || activeFilters.includes(type)}
                    onChange={() => toggleFilter(type)}
                    className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 capitalize">{type}s</span>
                </label>
              ))}
            </div>
            {activeFilters.length > 0 && (
              <button
                onClick={() => setActiveFilters([])}
                className="mt-3 text-xs text-primary-600 hover:text-primary-700"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Timeline Events */}
        <div className="flex-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-900">Timeline Events</h2>
              <span className="text-sm text-gray-500">
                {filteredEvents.length} events
              </span>
            </div>
            <div>
              {filteredEvents.map((event, index) => (
                <TimelineEvent
                  key={event.id}
                  event={event}
                  isLast={index === filteredEvents.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;
