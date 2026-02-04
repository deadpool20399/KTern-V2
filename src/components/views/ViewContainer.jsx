import { useMemo } from 'react';
import { useViewData, useArtifactTypes } from '../../data/store';
import TableView from './types/TableView';
import KanbanView from './types/KanbanView';
import ListView from './types/ListView';
import TimelineView from './types/TimelineView';
import CalendarView from './types/CalendarView';
import WBSView from './types/WBSView';
import MatrixView from './types/MatrixView';
import DashboardView from './types/DashboardView';

const VIEW_COMPONENTS = {
  table: TableView,
  kanban: KanbanView,
  list: ListView,
  timeline: TimelineView,
  calendar: CalendarView,
  wbs: WBSView,
  matrix: MatrixView,
  dashboard: DashboardView,
};

function ViewContainer({
  view,
  onViewChange,
  onArtifactClick,
  onArtifactUpdate,
  onArtifactDelete,
}) {
  const { getArtifactType } = useArtifactTypes();
  const { data, groupedData, aggregations, totalCount, artifactTypes } = useViewData(view);

  // Get the primary artifact type for this view
  const primaryArtifactType = useMemo(() => {
    if (view?.artifactTypes?.length === 1) {
      return getArtifactType(view.artifactTypes[0]);
    }
    return null;
  }, [view?.artifactTypes, getArtifactType]);

  // Get the view component
  const ViewComponent = VIEW_COMPONENTS[view?.type] || TableView;

  if (!view) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
        <p className="text-gray-500">No view selected</p>
      </div>
    );
  }

  return (
    <ViewComponent
      view={view}
      data={data}
      groupedData={groupedData}
      aggregations={aggregations}
      totalCount={totalCount}
      artifactType={primaryArtifactType}
      artifactTypes={artifactTypes}
      onViewChange={onViewChange}
      onArtifactClick={onArtifactClick}
      onArtifactUpdate={onArtifactUpdate}
      onArtifactDelete={onArtifactDelete}
    />
  );
}

export default ViewContainer;
