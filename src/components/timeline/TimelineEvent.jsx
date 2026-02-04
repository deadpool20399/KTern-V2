import { Link } from 'react-router-dom';
import { Flag, Mic, GitBranch, CheckCircle2, Circle } from 'lucide-react';

const iconMap = {
  milestone: Flag,
  interview: Mic,
  decision: GitBranch,
};

const colorMap = {
  milestone: 'bg-primary-500',
  interview: 'bg-accent-500',
  decision: 'bg-purple-500',
};

function TimelineEvent({ event, isLast }) {
  const Icon = iconMap[event.type] || Flag;

  return (
    <div className="flex gap-4">
      {/* Timeline Line and Dot */}
      <div className="flex flex-col items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${colorMap[event.type]} ${!event.completed ? 'opacity-50' : ''}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {!isLast && (
          <div className={`w-0.5 flex-1 my-2 ${event.completed ? 'bg-gray-300' : 'bg-gray-200'}`} />
        )}
      </div>

      {/* Content */}
      <div className={`flex-1 pb-8 ${!event.completed ? 'opacity-60' : ''}`}>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  event.type === 'milestone' ? 'bg-primary-100 text-primary-700' :
                  event.type === 'interview' ? 'bg-accent-100 text-accent-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </span>
                <span className="text-xs text-gray-400">{event.date}</span>
              </div>
              <h3 className="font-semibold text-slate-900">{event.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{event.description}</p>

              {event.artifacts && event.artifacts.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {event.artifacts.map(artifactId => (
                    <Link
                      key={artifactId}
                      to={`/artifact/${artifactId}`}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                    >
                      {artifactId}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <div className="flex-shrink-0 ml-4">
              {event.completed ? (
                <CheckCircle2 className="w-5 h-5 text-success-500" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TimelineEvent;
