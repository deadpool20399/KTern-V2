import { NavLink } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import {
  LayoutDashboard,
  Network,
  Search,
  Bot,
  Clock,
  Settings,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Eye,
  Plus,
  Star,
  Palette,
} from 'lucide-react';
import { useState } from 'react';
import { useArtifactTypes, useArtifacts, useViews } from '../../data/store';

const toPascalCase = (str) => {
  return (str || '')
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
};

const mainNavItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/knowledge-graph', icon: Network, label: 'Knowledge Graph' },
  { path: '/search', icon: Search, label: 'Search' },
  { path: '/agents', icon: Bot, label: 'AI Agents' },
  { path: '/timeline', icon: Clock, label: 'Timeline' },
];

function Sidebar() {
  const { artifactTypes, isLoading } = useArtifactTypes();
  const { allArtifacts } = useArtifacts();
  const { views, viewPreferences } = useViews();
  const [artifactsExpanded, setArtifactsExpanded] = useState(true);
  const [viewsExpanded, setViewsExpanded] = useState(true);
  const [settingsExpanded, setSettingsExpanded] = useState(false);

  // Get artifact types that should show in sidebar
  const sidebarTypes = artifactTypes.filter(t => t.showInSidebar);

  // Get current project stats
  const totalArtifacts = allArtifacts?.length || 0;
  const completionPercent = 33; // This would be calculated dynamically in real app

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        {/* Main Navigation */}
        <div className="space-y-1">
          {mainNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Artifacts Section */}
        <div className="mt-6">
          <button
            onClick={() => setArtifactsExpanded(!artifactsExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider hover:text-gray-600"
          >
            <span>Artifacts</span>
            {artifactsExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {artifactsExpanded && (
            <div className="mt-1 space-y-1">
              {isLoading ? (
                <div className="px-3 py-2 text-sm text-gray-400">Loading...</div>
              ) : sidebarTypes.length > 0 ? (
                sidebarTypes.map((type) => {
                  const Icon = LucideIcons[toPascalCase(type.icon)] || LucideIcons.File;
                  const count = allArtifacts?.filter(a => a.typeId === type.id).length || 0;

                  return (
                    <NavLink
                      key={type.id}
                      to={`/artifacts/${type.id}`}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-primary-50 text-primary-600'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`
                      }
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4" style={{ color: type.color }} />
                        <span>{type.namePlural}</span>
                      </div>
                      <span className="text-xs text-gray-400">{count}</span>
                    </NavLink>
                  );
                })
              ) : (
                <div className="px-3 py-2 text-sm text-gray-400">
                  No artifact types yet
                </div>
              )}
            </div>
          )}
        </div>

        {/* Views Section */}
        <div className="mt-6">
          <button
            onClick={() => setViewsExpanded(!viewsExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider hover:text-gray-600"
          >
            <span>Views</span>
            {viewsExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {viewsExpanded && (
            <div className="mt-1 space-y-1">
              {/* Favorite views */}
              {viewPreferences?.favoriteViews?.length > 0 && (
                <>
                  {views
                    .filter(v => viewPreferences.favoriteViews.includes(v.id))
                    .slice(0, 3)
                    .map((view) => {
                      const ViewIcon = LucideIcons[toPascalCase(view.icon || 'layout-grid')] || LucideIcons.LayoutGrid;
                      return (
                        <NavLink
                          key={view.id}
                          to={`/view/${view.id}`}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-primary-50 text-primary-600'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`
                          }
                        >
                          <div className="flex items-center gap-3">
                            <ViewIcon className="w-4 h-4" style={{ color: view.color }} />
                            <span className="truncate">{view.name}</span>
                          </div>
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        </NavLink>
                      );
                    })}
                </>
              )}

              {/* All views link */}
              <NavLink
                to="/views"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Eye className="w-4 h-4" />
                All Views
                {views.length > 0 && (
                  <span className="ml-auto text-xs text-gray-400">{views.length}</span>
                )}
              </NavLink>
            </div>
          )}
        </div>

        {/* Settings Section */}
        <div className="mt-6">
          <button
            onClick={() => setSettingsExpanded(!settingsExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider hover:text-gray-600"
          >
            <span>Settings</span>
            {settingsExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {settingsExpanded && (
            <div className="mt-1 space-y-1">
              <NavLink
                to="/settings/artifact-types"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Settings className="w-4 h-4" />
                Artifact Types
              </NavLink>
              <NavLink
                to="/settings/appearance"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Palette className="w-4 h-4" />
                Appearance
              </NavLink>
              <button
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 w-full"
              >
                <HelpCircle className="w-4 h-4" />
                Help
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Project Status Card */}
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg p-4 text-white">
          <p className="font-medium text-sm">Project Status</p>
          <p className="text-2xl font-bold mt-1">{totalArtifacts}</p>
          <p className="text-xs opacity-90">Total Artifacts</p>
          <div className="mt-2 bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            ></div>
          </div>
          <p className="text-xs mt-2 opacity-90">{completionPercent}% Complete</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
