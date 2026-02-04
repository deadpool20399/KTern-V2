import { Bot, Activity, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import AgentCard from '../components/agents/AgentCard';
import { agents, activityFeed } from '../data/mockData';

function Agents() {
  const activeAgents = agents.filter(a => a.status === 'active').length;
  const totalSuggestions = agents.reduce((sum, a) => sum + a.recentSuggestions.length, 0);
  const pendingQuestions = agents.reduce((sum, a) => sum + a.pendingQuestions.length, 0);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">AI Agents</h1>
        <p className="text-gray-500 mt-1">
          Autonomous agents working on your project
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-50 rounded-lg">
              <Bot className="w-5 h-5 text-primary-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{agents.length}</p>
              <p className="text-sm text-gray-500">Total Agents</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-success-50 rounded-lg">
              <Activity className="w-5 h-5 text-success-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{activeAgents}</p>
              <p className="text-sm text-gray-500">Active Now</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-warning-50 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-warning-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{totalSuggestions}</p>
              <p className="text-sm text-gray-500">Suggestions</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{pendingQuestions}</p>
              <p className="text-sm text-gray-500">Need Input</p>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
        {agents.map(agent => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      {/* Agent Activity Feed */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-400" />
          Agent Activity Log
        </h2>
        <div className="space-y-4">
          {activityFeed.filter(a => a.type === 'ai').map(activity => (
            <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-900 text-sm">{activity.agent}</span>
                  <span className="text-xs text-gray-400">{activity.timestamp}</span>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">
                  {activity.action}: {activity.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Agents;
