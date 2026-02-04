import { Bot, MessageCircle, Lightbulb, HelpCircle } from 'lucide-react';

function AgentCard({ agent }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success-500';
      case 'idle':
        return 'bg-gray-400';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'idle':
        return 'Idle';
      case 'error':
        return 'Error';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm"
          style={{ backgroundColor: agent.color }}
        >
          {agent.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-900">{agent.name}</h3>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`} />
              <span className="text-xs text-gray-500">{getStatusText(agent.status)}</span>
            </div>
          </div>
          <p className="text-sm text-gray-500">{agent.role}</p>
        </div>
      </div>

      {/* Current Task */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs font-medium text-gray-500 mb-1">Current Task</p>
        <p className="text-sm text-gray-700">{agent.currentTask}</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {Object.entries(agent.metrics).map(([key, value]) => (
          <div key={key} className="text-center">
            <p className="text-lg font-bold" style={{ color: agent.color }}>{value}</p>
            <p className="text-xs text-gray-500 capitalize">{key}</p>
          </div>
        ))}
      </div>

      {/* Recent Suggestions */}
      {agent.recentSuggestions.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <Lightbulb className="w-4 h-4 text-warning-500" />
            <p className="text-xs font-medium text-gray-500">Recent Suggestions</p>
          </div>
          <div className="space-y-2">
            {agent.recentSuggestions.slice(0, 2).map((suggestion, index) => (
              <p key={index} className="text-xs text-gray-600 bg-warning-50 p-2 rounded">
                {suggestion}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Pending Questions */}
      {agent.pendingQuestions.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            <HelpCircle className="w-4 h-4 text-primary-500" />
            <p className="text-xs font-medium text-gray-500">Needs Input</p>
          </div>
          <div className="space-y-2">
            {agent.pendingQuestions.map((question, index) => (
              <div key={index} className="text-xs text-gray-600 bg-primary-50 p-2 rounded border border-primary-100">
                <p>{question}</p>
                <div className="flex gap-2 mt-2">
                  <button className="px-2 py-1 bg-primary-500 text-white rounded text-xs hover:bg-primary-600 transition-colors">
                    Yes
                  </button>
                  <button className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300 transition-colors">
                    No
                  </button>
                  <button className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors">
                    Discuss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
          <MessageCircle className="w-4 h-4" />
          Chat
        </button>
        <button className="flex-1 px-3 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          View History
        </button>
      </div>
    </div>
  );
}

export default AgentCard;
