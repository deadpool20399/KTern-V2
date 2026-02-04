import { useMemo } from 'react';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useArtifacts, useArtifactTypes } from '../../../data/store';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'];

function DashboardView({
  view,
  data,
  aggregations,
  totalCount,
  artifactType,
  artifactTypes,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const { allArtifacts } = useArtifacts();

  // Default widgets if none configured
  const widgets = view?.config?.widgets || getDefaultWidgets(artifactType);

  // Calculate metrics
  const metrics = useMemo(() => {
    const total = data.length;
    const byStatus = {};
    const byDate = {};
    const recentItems = [];

    data.forEach(item => {
      // Count by status
      const status = item.status || 'No Status';
      byStatus[status] = (byStatus[status] || 0) + 1;

      // Count by date (last 30 days)
      const date = new Date(item.createdAt).toLocaleDateString();
      byDate[date] = (byDate[date] || 0) + 1;

      // Recent items
      if (recentItems.length < 5) {
        recentItems.push(item);
      }
    });

    // Calculate completion rate if status workflow exists
    let completionRate = 0;
    if (artifactType?.statusWorkflow) {
      const completedStatuses = artifactType.statusWorkflow
        .filter(s => s.name?.toLowerCase().includes('done') ||
                    s.name?.toLowerCase().includes('complete') ||
                    s.name?.toLowerCase().includes('closed'))
        .map(s => s.id);

      const completed = data.filter(d => completedStatuses.includes(d.status)).length;
      completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    }

    // Status distribution for pie chart
    const statusDistribution = Object.entries(byStatus).map(([status, count]) => {
      const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
      return {
        name: statusDef?.name || status,
        value: count,
        color: statusDef?.color || '#6B7280',
      };
    });

    return {
      total,
      byStatus,
      byDate,
      recentItems,
      completionRate,
      statusDistribution,
    };
  }, [data, artifactType]);

  // Get status name
  const getStatusName = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.name || status;
  };

  const getStatusColor = (status) => {
    const statusDef = artifactType?.statusWorkflow?.find(s => s.id === status);
    return statusDef?.color || '#6B7280';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Count */}
      <MetricCard
        title="Total Items"
        value={metrics.total}
        icon={<CheckCircle className="w-5 h-5 text-primary-500" />}
        color="primary"
      />

      {/* Completion Rate */}
      {artifactType?.hasStatusWorkflow && (
        <MetricCard
          title="Completion Rate"
          value={`${metrics.completionRate}%`}
          icon={
            metrics.completionRate >= 80 ? (
              <TrendingUp className="w-5 h-5 text-green-500" />
            ) : metrics.completionRate >= 50 ? (
              <Minus className="w-5 h-5 text-yellow-500" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-500" />
            )
          }
          color={
            metrics.completionRate >= 80 ? 'green' :
            metrics.completionRate >= 50 ? 'yellow' : 'red'
          }
        />
      )}

      {/* Open Items */}
      {artifactType?.hasStatusWorkflow && (
        <MetricCard
          title="In Progress"
          value={
            Object.entries(metrics.byStatus)
              .filter(([status]) => {
                const name = getStatusName(status).toLowerCase();
                return name.includes('progress') || name.includes('development') || name.includes('review');
              })
              .reduce((sum, [, count]) => sum + count, 0)
          }
          icon={<Clock className="w-5 h-5 text-yellow-500" />}
          color="yellow"
        />
      )}

      {/* Blocked/Issues */}
      <MetricCard
        title="Needs Attention"
        value={
          Object.entries(metrics.byStatus)
            .filter(([status]) => {
              const name = getStatusName(status).toLowerCase();
              return name.includes('block') || name.includes('issue') || name.includes('hold');
            })
            .reduce((sum, [, count]) => sum + count, 0)
        }
        icon={<AlertCircle className="w-5 h-5 text-red-500" />}
        color="red"
      />

      {/* Status Distribution Chart */}
      <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-medium text-slate-800 mb-4">Status Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={metrics.statusDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {metrics.statusDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ payload }) => {
                  if (payload?.[0]) {
                    return (
                      <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2">
                        <p className="text-sm font-medium">{payload[0].payload.name}</p>
                        <p className="text-sm text-gray-600">{payload[0].value} items</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend
                verticalAlign="middle"
                align="right"
                layout="vertical"
                formatter={(value, entry) => (
                  <span className="text-sm text-gray-700">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Status Breakdown Bar Chart */}
      <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-medium text-slate-800 mb-4">Status Breakdown</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.statusDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                content={({ payload }) => {
                  if (payload?.[0]) {
                    return (
                      <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2">
                        <p className="text-sm font-medium">{payload[0].payload.name}</p>
                        <p className="text-sm text-gray-600">{payload[0].value} items</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {metrics.statusDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Items */}
      <div className="md:col-span-2 lg:col-span-4 bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-medium text-slate-800 mb-4">Recent Items</h3>
        <div className="divide-y divide-gray-100">
          {metrics.recentItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 py-3 cursor-pointer hover:bg-gray-50 -mx-4 px-4"
              onClick={() => onArtifactClick?.(item)}
            >
              <span className="text-xs font-mono text-gray-400 w-20">{item.id}</span>
              <span className="flex-1 text-sm text-slate-700 truncate">
                {item.values?.title || 'Untitled'}
              </span>
              {item.status && (
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{
                    backgroundColor: getStatusColor(item.status),
                    color: '#fff',
                  }}
                >
                  {getStatusName(item.status)}
                </span>
              )}
              <span className="text-xs text-gray-400">
                {new Date(item.updatedAt).toLocaleDateString()}
              </span>
            </div>
          ))}
          {metrics.recentItems.length === 0 && (
            <div className="py-8 text-center text-gray-500">
              No items to display
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Metric Card Component
function MetricCard({ title, value, icon, color, trend }) {
  const colorClasses = {
    primary: 'bg-primary-50 border-primary-200',
    green: 'bg-green-50 border-green-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    red: 'bg-red-50 border-red-200',
  };

  return (
    <div className={`rounded-xl border p-4 ${colorClasses[color] || colorClasses.primary}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-600">{title}</span>
        {icon}
      </div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {trend && (
        <div className={`text-xs mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {trend > 0 ? '+' : ''}{trend}% from last week
        </div>
      )}
    </div>
  );
}

// Get default widgets for dashboard
function getDefaultWidgets(artifactType) {
  return [
    { id: 'total', type: 'metric', title: 'Total' },
    { id: 'status-dist', type: 'chart', title: 'Status Distribution' },
    { id: 'recent', type: 'table', title: 'Recent Items' },
  ];
}

export default DashboardView;
