import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { EditorPage } from './pages/EditorPage';
import { NewProjectModal } from './pages/NewProjectModal';
import { SAMPLE_PROJECTS } from './mock/sampleData';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState('landing'); // 'landing' | 'login' | 'register' | 'dashboard' | 'editor'
  const [user, setUser] = useState({
    id: 'user_1',
    name: 'Staff Architect',
    email: 'architect@threadline.dev',
  });
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [activeProject, setActiveProject] = useState(SAMPLE_PROJECTS[0]);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);

  const handleOpenProject = (project) => {
    setActiveProject(project);
    setCurrentRoute('editor');
  };

  const handleCreateProject = (newProject) => {
    setProjects([newProject, ...projects]);
    setActiveProject(newProject);
    setCurrentRoute('editor');
  };

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter((p) => p.id !== projectId));
  };

  const handleDuplicateProject = (project) => {
    const duplicated = {
      ...project,
      id: `proj_${Date.now()}`,
      name: `${project.name} (Copy)`,
      updatedAt: 'Just now',
    };
    setProjects([duplicated, ...projects]);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white">
      {/* Universal Navbar */}
      <Navbar
        currentRoute={currentRoute}
        setCurrentRoute={setCurrentRoute}
        user={user}
        onOpenNewProject={() => setNewProjectModalOpen(true)}
      />

      {/* Dynamic View Routing */}
      <main className="flex-1 flex flex-col">
        {currentRoute === 'landing' && (
          <LandingPage
            onLaunchEditor={() => setCurrentRoute('editor')}
            onOpenDashboard={() => setCurrentRoute('dashboard')}
            onGoToLogin={() => setCurrentRoute('login')}
          />
        )}

        {currentRoute === 'login' && (
          <LoginPage
            onLoginSuccess={(loggedInUser) => {
              setUser(loggedInUser);
              setCurrentRoute('dashboard');
            }}
            onGoToRegister={() => setCurrentRoute('register')}
            onGoHome={() => setCurrentRoute('landing')}
          />
        )}

        {currentRoute === 'register' && (
          <RegisterPage
            onRegisterSuccess={(registeredUser) => {
              setUser(registeredUser);
              setCurrentRoute('dashboard');
            }}
            onGoToLogin={() => setCurrentRoute('login')}
            onGoHome={() => setCurrentRoute('landing')}
          />
        )}

        {currentRoute === 'dashboard' && (
          <DashboardPage
            projects={projects}
            onOpenProject={handleOpenProject}
            onOpenNewProject={() => setNewProjectModalOpen(true)}
            onDeleteProject={handleDeleteProject}
            onDuplicateProject={handleDuplicateProject}
          />
        )}

        {currentRoute === 'editor' && (
          <EditorPage
            project={activeProject}
            onBackToDashboard={() => setCurrentRoute('dashboard')}
          />
        )}
      </main>

      {/* New Project Modal */}
      <NewProjectModal
        isOpen={newProjectModalOpen}
        onClose={() => setNewProjectModalOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
}
