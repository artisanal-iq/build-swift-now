import SEO from '@/components/SEO'
import { useAuth } from '@/context/AuthContext'
import RequireAuth from '@/components/RequireAuth'
import PRDViewer from '@/components/PRDViewer'
import SprintTracker from '@/components/SprintTracker'
import FileUploads from '@/components/FileUploads'
import Messages from '@/components/Messages'

const DashboardContent = () => {
  const { signOut, role } = useAuth()
  return (
    <>
      <SEO
        title="Client Dashboard | SprintBuild"
        description="Track your SprintBuild project progress, view PRDs, upload files, and message your development team."
      />
      <div className="container mx-auto p-6 space-y-8">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Client Dashboard</h1>
          <button onClick={signOut} className="underline text-sm">Sign Out</button>
        </header>
        <SprintTracker />
        <PRDViewer />
        <FileUploads />
        <Messages />
      </div>
    </>
  )
}

const Dashboard = () => (
  <RequireAuth>
    <DashboardContent />
  </RequireAuth>
)

export default Dashboard
