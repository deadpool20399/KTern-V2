import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import KnowledgeGraphPage from './pages/KnowledgeGraphPage'
import Search from './pages/Search'
import ArtifactDetail from './pages/ArtifactDetail'
import Agents from './pages/Agents'
import Timeline from './pages/Timeline'
import ArtifactTypesPage from './pages/ArtifactTypesPage'
import ArtifactTypeEditor from './pages/ArtifactTypeEditor'
import ArtifactListPage from './pages/ArtifactListPage'
import ArtifactFormPage from './pages/ArtifactFormPage'
import ViewsPage from './pages/ViewsPage'
import ViewDetailPage from './pages/ViewDetailPage'
import AppearanceSettings from './pages/AppearanceSettings'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/knowledge-graph" element={<KnowledgeGraphPage />} />
        <Route path="/search" element={<Search />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/timeline" element={<Timeline />} />

        {/* Settings */}
        <Route path="/settings/artifact-types" element={<ArtifactTypesPage />} />
        <Route path="/settings/artifact-types/new" element={<ArtifactTypeEditor />} />
        <Route path="/settings/artifact-types/:id/edit" element={<ArtifactTypeEditor />} />
        <Route path="/settings/appearance" element={<AppearanceSettings />} />

        {/* Artifact Management */}
        <Route path="/artifacts/:typeId" element={<ArtifactListPage />} />
        <Route path="/artifacts/:typeId/new" element={<ArtifactFormPage />} />
        <Route path="/artifacts/:typeId/:artifactId/edit" element={<ArtifactFormPage />} />

        {/* Artifact Detail */}
        <Route path="/artifact/:id" element={<ArtifactDetail />} />

        {/* Views */}
        <Route path="/views" element={<ViewsPage />} />
        <Route path="/view/:viewId" element={<ViewDetailPage />} />
      </Routes>
    </Layout>
  )
}

export default App
