import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { Documents } from './pages/Documents';
import { DocumentDetail } from './pages/DocumentDetail';
import { DocumentCreate } from './pages/DocumentCreate';
import { Analytics } from './pages/Analytics';
import { Tasks } from './pages/Tasks';
import { CreateTask } from './pages/CreateTask';
import { AIAgents } from './pages/AIAgents';
import { AgentMonitoring } from './pages/AgentMonitoring';
import { RAGChat } from './pages/RAGChat';
import { Users } from './pages/Users';
import { UserDetail } from './pages/UserDetail';
import { UserEdit } from './pages/UserEdit';
import { UserCreate } from './pages/UserCreate';
import { Settings } from './pages/Settings';
import { Search } from './pages/Search';
import { UsersProvider } from './context/UsersContext';

const router = createBrowserRouter([
  { path: "/", element: <Dashboard /> },
  { path: "/documents", element: <Documents /> },
  { path: "/documents/create", element: <DocumentCreate /> },
  { path: "/documents/:id", element: <DocumentDetail /> },
  { path: "/analytics", element: <Analytics /> },
  { path: "/tasks", element: <Tasks /> },
  { path: "/tasks/create", element: <CreateTask /> },
  { path: "/ai-agents", element: <AIAgents /> },
  { path: "/ai-agents/:id", element: <AgentMonitoring /> },
  { path: "/agents", element: <AIAgents /> },
  { path: "/rag", element: <RAGChat /> },
  { path: "/users", element: <Users /> },
  { path: "/users/create", element: <UserCreate /> },
  { path: "/users/:id", element: <UserDetail /> },
  { path: "/users/:id/edit", element: <UserEdit /> },
  { path: "/settings", element: <Settings /> },
  { path: "/search", element: <Search /> },
]);

function App() {
  return (
    <UsersProvider>
      <RouterProvider router={router} />
    </UsersProvider>
  );
}

export default App;
