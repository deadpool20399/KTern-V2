import { Link } from 'react-router-dom';
import { Calendar, Users, Boxes, TrendingUp } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import ProjectHealthWidget from '../components/dashboard/ProjectHealthWidget';
import ContextGraphPreview from '../components/dashboard/ContextGraphPreview';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import QuickActions from '../components/dashboard/QuickActions';
import AIInsights from '../components/dashboard/AIInsights';
import { useArtifactTypes, useArtifacts } from '../data/store';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

// Project info (would come from project settings in real app)
const projectInfo = {
  name: "S/4HANA Migration - Global Manufacturing Inc.",
  duration: "18 months",
  currentMonth: 6,
  teamSize: 25,
  modules: ["Finance (FI)", "Procurement (MM)", "Sales (SD)"],
  completionPercent: 33,
  startDate: "2024-01-15",
  targetDate: "2025-07-15",
};

function Dashboard() {
  const { artifactTypes, isLoading: typesLoading } = useArtifactTypes();
  const { allArtifacts, isLoading: artifactsLoading } = useArtifacts();

  const isLoading = typesLoading || artifactsLoading;

  // Calculate total artifacts
  const totalArtifacts = allArtifacts?.length || 0;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{projectInfo.name}</h1>
        <p className="text-gray-500 mt-1">
          {projectInfo.startDate} - {projectInfo.targetDate} · {projectInfo.duration}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          icon={Calendar}
          label="Project Timeline"
          value={`Month ${projectInfo.currentMonth}`}
          subValue={`of ${projectInfo.duration}`}
          color="primary"
        />
        <StatsCard
          icon={Users}
          label="Team Members"
          value={projectInfo.teamSize}
          subValue="Active contributors"
          color="accent"
        />
        <StatsCard
          icon={Boxes}
          label="Artifact Types"
          value={artifactTypes.length}
          subValue="Configured"
          color="purple"
        />
        <StatsCard
          icon={TrendingUp}
          label="Total Artifacts"
          value={totalArtifacts}
          subValue="Created"
          color="success"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Artifacts Overview - Dynamic */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">Artifacts Overview</h3>
              <Link
                to="/settings/artifact-types"
                className="text-sm text-primary-600 hover:text-primary-700"
              >
                Manage Types
              </Link>
            </div>
            {isLoading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {artifactTypes.slice(0, 6).map((type) => {
                  const Icon = LucideIcons[toPascalCase(type.icon)] || LucideIcons.File;
                  const count = allArtifacts?.filter(a => a.typeId === type.id).length || 0;

                  return (
                    <Link
                      key={type.id}
                      to={`/artifacts/${type.id}`}
                      className="text-center p-3 rounded-lg hover:shadow-md transition-shadow"
                      style={{ backgroundColor: `${type.color}10` }}
                    >
                      <div className="flex justify-center mb-2">
                        <Icon className="w-5 h-5" style={{ color: type.color }} />
                      </div>
                      <p className="text-2xl font-bold" style={{ color: type.color }}>
                        {count}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{type.namePlural}</p>
                    </Link>
                  );
                })}
              </div>
            )}
            {artifactTypes.length > 6 && (
              <div className="mt-4 text-center">
                <Link
                  to="/settings/artifact-types"
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  View all {artifactTypes.length} artifact types
                </Link>
              </div>
            )}
          </div>

          {/* Context Graph Preview */}
          <ContextGraphPreview />

          {/* Activity Feed */}
          <ActivityFeed />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Project Health */}
          <ProjectHealthWidget />

          {/* Quick Actions */}
          <QuickActions />

          {/* AI Insights */}
          <AIInsights />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
