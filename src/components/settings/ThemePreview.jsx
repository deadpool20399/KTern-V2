import {
  Bell,
  Search,
  Home,
  FileText,
  Settings,
  User,
  Plus,
  MoreHorizontal,
  Check,
  X,
  AlertCircle,
  CheckCircle,
  Clock,
  Star,
  Edit,
  Trash2,
  ChevronDown,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

function ThemePreview() {
  const { theme } = useTheme();
  const colors = theme.colors;

  return (
    <div className="space-y-6">
      {/* Main Preview */}
      <div
        className="rounded-xl overflow-hidden border"
        style={{
          backgroundColor: colors.background,
          borderColor: colors.border,
        }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 flex items-center justify-between border-b"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: colors.primary[500] }}
            >
              <span className="text-white text-sm font-bold">K</span>
            </div>
            <span
              className="font-semibold"
              style={{ color: colors.text }}
            >
              KTern Preview
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="px-3 py-1.5 rounded-lg flex items-center gap-2 text-sm"
              style={{
                backgroundColor: colors.surfaceHover,
                color: colors.textSecondary,
              }}
            >
              <Search className="w-4 h-4" />
              <span>Search...</span>
            </div>
            <div className="relative">
              <Bell
                className="w-5 h-5"
                style={{ color: colors.textSecondary }}
              />
              <div
                className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                style={{ backgroundColor: colors.danger[500] }}
              />
            </div>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
              style={{
                backgroundColor: colors.primary[100],
                color: colors.primary[700],
              }}
            >
              SC
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex">
          {/* Sidebar */}
          <div
            className="w-48 p-3 border-r"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            {[
              { icon: Home, label: 'Dashboard', active: true },
              { icon: FileText, label: 'Artifacts' },
              { icon: Settings, label: 'Settings' },
              { icon: User, label: 'Profile' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 rounded-lg mb-1 cursor-pointer"
                style={{
                  backgroundColor: item.active ? colors.primary[50] : 'transparent',
                  color: item.active ? colors.primary[600] : colors.textSecondary,
                }}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 p-4">
            {/* Page Title */}
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold"
                style={{ color: colors.text }}
              >
                Dashboard
              </h2>
              <button
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-white"
                style={{ backgroundColor: colors.primary[500] }}
              >
                <Plus className="w-4 h-4" />
                New Item
              </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[
                { label: 'Total Items', value: '1,234', color: colors.primary },
                { label: 'Completed', value: '892', color: colors.success },
                { label: 'In Progress', value: '156', color: colors.warning },
                { label: 'Overdue', value: '23', color: colors.danger },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg border"
                  style={{
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  }}
                >
                  <p
                    className="text-xs mb-1"
                    style={{ color: colors.textSecondary }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="text-xl font-bold"
                    style={{ color: stat.color[500] }}
                  >
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Table Preview */}
            <div
              className="rounded-lg border overflow-hidden"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              {/* Table Header */}
              <div
                className="grid grid-cols-4 gap-4 px-4 py-2 text-xs font-medium border-b"
                style={{
                  backgroundColor: colors.surfaceHover,
                  borderColor: colors.border,
                  color: colors.textSecondary,
                }}
              >
                <span>Name</span>
                <span>Status</span>
                <span>Priority</span>
                <span>Actions</span>
              </div>

              {/* Table Rows */}
              {[
                { name: 'Requirement #1', status: 'Completed', statusColor: colors.success },
                { name: 'Requirement #2', status: 'In Progress', statusColor: colors.warning },
                { name: 'Requirement #3', status: 'Pending', statusColor: colors.textMuted },
              ].map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-4 gap-4 px-4 py-3 border-b last:border-b-0 items-center"
                  style={{ borderColor: colors.border }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: colors.text }}
                  >
                    {row.name}
                  </span>
                  <span
                    className="text-xs px-2 py-1 rounded-full w-fit"
                    style={{
                      backgroundColor: row.statusColor[100] || colors.surfaceHover,
                      color: row.statusColor[700] || row.statusColor,
                    }}
                  >
                    {row.status}
                  </span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((star) => (
                      <Star
                        key={star}
                        className="w-3 h-3"
                        style={{
                          color: star <= 2 ? colors.warning[500] : colors.textMuted,
                          fill: star <= 2 ? colors.warning[500] : 'none',
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1">
                    <button
                      className="p-1 rounded hover:bg-gray-100"
                      style={{ color: colors.textSecondary }}
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                    <button
                      className="p-1 rounded hover:bg-gray-100"
                      style={{ color: colors.danger[500] }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Component Samples */}
      <div className="grid grid-cols-2 gap-6">
        {/* Buttons */}
        <div
          className="p-5 rounded-xl border"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <h3
            className="font-semibold mb-4"
            style={{ color: colors.text }}
          >
            Buttons
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: colors.primary[500] }}
            >
              Primary
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: colors.accent[500] }}
            >
              Accent
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: colors.success[500] }}
            >
              Success
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: colors.warning[500] }}
            >
              Warning
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ backgroundColor: colors.danger[500] }}
            >
              Danger
            </button>
            <button
              className="px-4 py-2 rounded-lg text-sm font-medium border"
              style={{
                backgroundColor: 'transparent',
                borderColor: colors.border,
                color: colors.text,
              }}
            >
              Outline
            </button>
          </div>
        </div>

        {/* Alerts */}
        <div
          className="p-5 rounded-xl border"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <h3
            className="font-semibold mb-4"
            style={{ color: colors.text }}
          >
            Alerts
          </h3>
          <div className="space-y-2">
            {[
              { icon: CheckCircle, label: 'Success message', color: colors.success },
              { icon: AlertCircle, label: 'Warning message', color: colors.warning },
              { icon: X, label: 'Error message', color: colors.danger },
            ].map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 rounded-lg"
                style={{ backgroundColor: alert.color[50] || colors.surfaceHover }}
              >
                <alert.icon
                  className="w-4 h-4"
                  style={{ color: alert.color[500] }}
                />
                <span
                  className="text-sm"
                  style={{ color: alert.color[700] }}
                >
                  {alert.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Elements */}
        <div
          className="p-5 rounded-xl border"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <h3
            className="font-semibold mb-4"
            style={{ color: colors.text }}
          >
            Form Elements
          </h3>
          <div className="space-y-3">
            <div>
              <label
                className="block text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                Text Input
              </label>
              <input
                type="text"
                placeholder="Enter text..."
                className="w-full px-3 py-2 rounded-lg border text-sm focus:outline-none"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.text,
                }}
              />
            </div>
            <div>
              <label
                className="block text-sm mb-1"
                style={{ color: colors.textSecondary }}
              >
                Select
              </label>
              <div
                className="flex items-center justify-between px-3 py-2 rounded-lg border text-sm"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.text,
                }}
              >
                <span>Choose option</span>
                <ChevronDown className="w-4 h-4" style={{ color: colors.textMuted }} />
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div
          className="p-5 rounded-xl border"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
          }}
        >
          <h3
            className="font-semibold mb-4"
            style={{ color: colors.text }}
          >
            Badges & Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Primary', color: colors.primary },
              { label: 'Accent', color: colors.accent },
              { label: 'Success', color: colors.success },
              { label: 'Warning', color: colors.warning },
              { label: 'Danger', color: colors.danger },
            ].map((badge, i) => (
              <span
                key={i}
                className="px-2 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: badge.color[100],
                  color: badge.color[700],
                }}
              >
                {badge.label}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              { label: 'Solid', color: colors.primary },
              { label: 'Solid', color: colors.accent },
              { label: 'Solid', color: colors.success },
            ].map((badge, i) => (
              <span
                key={i}
                className="px-2 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: badge.color[500] }}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ThemePreview;
