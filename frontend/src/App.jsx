import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { LaunchPage } from './pages/LaunchPage'
import { ProjectPage } from './pages/ProjectPage'
import { ProfilePage } from './pages/ProfilePage'
import { RewardsPage } from './pages/RewardsPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { NFTPage } from './pages/NFTPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/launch" element={<LaunchPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:id" element={<ProjectPage />} />
        <Route path="/profile/:wallet" element={<ProfilePage />} />
        <Route path="/rewards" element={<RewardsPage />} />
        <Route path="/nft/:mint" element={<NFTPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

export default App







