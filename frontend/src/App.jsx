import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Modal } from './components/ui/Modal';
import { Button } from './components/ui/Button';
import { ThreadlineLoader } from './components/ui/ThreadlineLoader';
import { ThreadNeedleCursor } from './components/ui/ThreadNeedleCursor';
import { Layers, Plus, Compass } from 'lucide-react';
import { projectsApi } from './services/projectsApi';
import { authApi } from './services/authApi';

const lazyPage = (loader, exportName) => lazy(() => loader().then((module) => ({ default: module[exportName] })));
const LandingPage = lazyPage(() => import('./pages/LandingPage'), 'LandingPage');
const LoginPage = lazyPage(() => import('./pages/LoginPage'), 'LoginPage');
const RegisterPage = lazyPage(() => import('./pages/RegisterPage'), 'RegisterPage');
const DashboardPage = lazyPage(() => import('./pages/DashboardPage'), 'DashboardPage');
const EditorPage = lazyPage(() => import('./pages/EditorPage'), 'EditorPage');
const SharedViewPage = lazyPage(() => import('./pages/SharedViewPage'), 'SharedViewPage');
const NewProjectModal = lazyPage(() => import('./pages/NewProjectModal'), 'NewProjectModal');
const OAuthCallbackPage = lazyPage(() => import('./pages/OAuthCallbackPage'), 'OAuthCallbackPage');

function readCachedUser() {
  try {
    const cachedUser = JSON.parse(localStorage.getItem('threadline_user') || 'null');
    return cachedUser && typeof cachedUser === 'object' && !Array.isArray(cachedUser) && (cachedUser.id || cachedUser.email)
      ? cachedUser
      : null;
  } catch {
    return null;
  }
}

function RouteFallback() {
  return (
    <div className="flex flex-1 min-h-full w-full items-center justify-center bg-[#0d0d0d]">
      <ThreadlineLoader label="Loading workspace…" />
    </div>
  );
}

export default function App() {
  const [shareToken, setShareToken] = useState(() => {
    const match = window.location.pathname.match(/^\/share\/([^/]+)\/?$/);
    return match ? decodeURIComponent(match[1]) : null;
  });
  const [oauthCallback, setOAuthCallback] = useState(() => {
    if (window.location.pathname !== '/auth/callback') return null;
    const payload = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    return { code: payload.get('code') || '', error: payload.get('error') || '' };
  });

  const [currentRoute, setCurrentRoute] = useState(() => {
    try {
      const savedRoute = sessionStorage.getItem('threadline_route');
      const cachedUser = readCachedUser();
      if (cachedUser && (savedRoute === 'dashboard' || savedRoute === 'editor')) {
        return savedRoute;
      }
      return cachedUser ? 'dashboard' : 'landing';
    } catch {
      return 'landing';
    }
  });

  const [user, setUser] = useState(readCachedUser);
  const [authNotice, setAuthNotice] = useState('');
  const [projects, setProjects] = useState(() => {
    try {
      const cachedUser = localStorage.getItem('threadline_user');
      const parsedUser = cachedUser ? JSON.parse(cachedUser) : null;
      const key = parsedUser ? `threadline_projects_cache_${parsedUser.id || parsedUser.email}` : null;
      const cachedProjects = key ? localStorage.getItem(key) : null;
      return cachedProjects ? JSON.parse(cachedProjects) : [];
    } catch {
      return [];
    }
  });
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [activeProject, setActiveProject] = useState(() => {
    try {
      const saved = sessionStorage.getItem('threadline_active_project');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);
  const [noProjectsModalOpen, setNoProjectsModalOpen] = useState(false);

  // Synchronize route and active project
  useEffect(() => {
    sessionStorage.setItem('threadline_route', currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    if (activeProject) {
      sessionStorage.setItem('threadline_active_project', JSON.stringify(activeProject));
    } else {
      sessionStorage.removeItem('threadline_active_project');
    }
  }, [activeProject]);

  // Synchronize user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('threadline_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('threadline_user');
      localStorage.removeItem('threadline_token');
    }
  }, [user]);

  // Redirect to sign-in if the stored JWT is rejected as expired/invalid
  useEffect(() => {
    const handleSessionExpired = () => {
      setUser(null);
      setActiveProject(null);
      setAuthNotice('Your session expired. Please sign in again.');
      setCurrentRoute('login');
    };
    window.addEventListener('threadline:session-expired', handleSessionExpired);
    return () => window.removeEventListener('threadline:session-expired', handleSessionExpired);
  }, []);

  // Persist projects cache per user in localStorage so refreshes never lose edits
  useEffect(() => {
    if (!user) return;
    try {
      const key = `threadline_projects_cache_${user.id || user.email}`;
      localStorage.setItem(key, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [user, projects]);

  // Load projects from MongoDB Atlas and merge with any newer local drafts
  const loadProjectsFromAtlas = useCallback(async () => {
    if (!localStorage.getItem('threadline_token')) return;
    setProjectsLoading(true);
    try {
      const atlasProjects = await projectsApi.getAll();
      const cachedUser = localStorage.getItem('threadline_user');
      const parsedUser = cachedUser ? JSON.parse(cachedUser) : null;
      const cacheKey = parsedUser ? `threadline_projects_cache_${parsedUser.id || parsedUser.email}` : null;
      const cachedList = cacheKey ? JSON.parse(localStorage.getItem(cacheKey) || '[]') : [];

      const cachedById = new Map(cachedList.map((p) => [p.id, p]));
      const merged = atlasProjects.map((remote) => {
        const local = cachedById.get(remote.id);
        if (!local) return remote;
        const localTime = local.updatedAt ? new Date(local.updatedAt).getTime() : 0;
        const remoteTime = remote.updatedAt ? new Date(remote.updatedAt).getTime() : 0;
        if (local.pendingSync && localTime > remoteTime) {
          // Retry syncing newer local draft to Atlas in background
          projectsApi
            .update(remote.id, {
              name: local.name,
              nodes: local.nodes || [],
              edges: local.edges || [],
            })
            .catch(() => {});
          return local;
        }
        return remote;
      });

      // Keep any local-only unsynced projects
      const remoteIds = new Set(atlasProjects.map((p) => p.id));
      for (const local of cachedList) {
        if (!remoteIds.has(local.id) && String(local.id).startsWith('local_')) {
          merged.unshift(local);
        }
      }

      setProjects(merged);
      setActiveProject((currentActive) => {
        if (!currentActive) return currentActive;
        const fresh = merged.find((p) => p.id === currentActive.id);
        if (!fresh) return currentActive;
        const localTime = currentActive.updatedAt ? new Date(currentActive.updatedAt).getTime() : 0;
        const remoteTime = fresh.updatedAt ? new Date(fresh.updatedAt).getTime() : 0;
        return localTime > remoteTime ? currentActive : fresh;
      });
    } catch (err) {
      console.warn('[Projects] Could not load from Atlas:', err.message);
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  // On page refresh: reload user projects from Atlas
  useEffect(() => {
    if (user && localStorage.getItem('threadline_token')) {
      loadProjectsFromAtlas();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Visualizer launcher: opens most recent project or prompts to create one first
  const handleLaunchVisualizer = () => {
    if (!user) {
      navigateTo('login', 'Please sign in to launch the Visualizer.');
      return;
    }
    if (!projects || projects.length === 0) {
      setNoProjectsModalOpen(true);
      return;
    }
    // If user has multiple projects, open the most recent used one
    const mostRecent =
      activeProject && projects.some((p) => p.id === activeProject.id)
        ? activeProject
        : projects[0];
    setActiveProject(mostRecent);
    setCurrentRoute('editor');
  };

  // Auth Guard navigation helper
  const navigateTo = (route, notice = '') => {
    if (!user && (route === 'dashboard' || route === 'editor')) {
      setAuthNotice(notice || 'Please sign in to access your workspace.');
      setCurrentRoute('login');
      return;
    }
    if (route === 'editor') {
      handleLaunchVisualizer();
      return;
    }
    setAuthNotice('');
    setCurrentRoute(route);
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setAuthNotice('');
    setCurrentRoute('dashboard');
    loadProjectsFromAtlas();
  };

  const handleRegisterSuccess = (registeredUser) => {
    setUser(registeredUser);
    setAuthNotice('');
    setProjects([]);
    setCurrentRoute('dashboard');
  };

  const handleOAuthSuccess = (googleUser) => {
    window.history.replaceState({}, '', '/');
    setOAuthCallback(null);
    handleLoginSuccess(googleUser);
  };

  const returnToLoginFromOAuth = () => {
    window.history.replaceState({}, '', '/');
    setOAuthCallback(null);
    setCurrentRoute('login');
  };

  const handleLogout = () => {
    authApi.logout();
    setUser(null);
    setProjects([]);
    setActiveProject(null);
    sessionStorage.removeItem('threadline_route');
    sessionStorage.removeItem('threadline_active_project');
    setCurrentRoute('landing');
  };

  const handleOpenProject = (project) => {
    if (!user) {
      navigateTo('login', 'Please sign in to open and edit architectures.');
      return;
    }
    setActiveProject(project);
    setCurrentRoute('editor');
  };


  // Create project -> save to MongoDB Atlas first, then show in dashboard
  const handleCreateProject = async (newProjectData) => {
    try {
      const saved = await projectsApi.create({
        name: newProjectData.name,
        description: newProjectData.description,
        nodes: newProjectData.nodes || [],
        edges: newProjectData.edges || [],
        template: newProjectData.template || 'blank',
      });
      setProjects((prev) => [saved, ...prev]);
      setActiveProject(saved);
      setCurrentRoute('editor');
    } catch (err) {
      console.warn('[Projects] Atlas save failed, using local fallback:', err.message);
      // Fallback: still open the editor even if save fails
      const local = { ...newProjectData, id: `local_${Date.now()}` };
      setProjects((prev) => [local, ...prev]);
      setActiveProject(local);
      setCurrentRoute('editor');
    }
  };

  // Sync project updates from EditorPage into state & local backup
  const handleProjectSaved = useCallback((updatedProject, previousId) => {
    const matchId = previousId || updatedProject.id;
    setActiveProject(updatedProject);
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === matchId || p.id === updatedProject.id);
      if (exists) {
        return prev.map((p) =>
          p.id === matchId || p.id === updatedProject.id ? updatedProject : p
        );
      }
      return [updatedProject, ...prev];
    });
  }, []);

  // Delete project from Atlas
  const handleDeleteProject = async (projectId) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    try {
      await projectsApi.remove(projectId);
    } catch (err) {
      console.warn('[Projects] Could not delete from Atlas:', err.message);
    }
  };

  // Duplicate project -> save the copy to Atlas
  const handleDuplicateProject = async (project) => {
    try {
      const copy = await projectsApi.create({
        name: `${project.name} (Copy)`,
        description: project.description || '',
        nodes: project.nodes || [],
        edges: project.edges || [],
        template: project.template || 'blank',
      });
      setProjects((prev) => [copy, ...prev]);
    } catch (err) {
      console.warn('[Projects] Could not duplicate to Atlas:', err.message);
      const local = {
        ...project,
        id: `local_${Date.now()}`,
        name: `${project.name} (Copy)`,
      };
      setProjects((prev) => [local, ...prev]);
    }
  };

  if (oauthCallback) {
    return (
      <Suspense fallback={<RouteFallback />}>
        <OAuthCallbackPage
          code={oauthCallback.code}
          error={oauthCallback.error}
          onSuccess={handleOAuthSuccess}
          onGoToLogin={returnToLoginFromOAuth}
        />
      </Suspense>
    );
  }

  if (shareToken) {
    return (
      <Suspense fallback={<RouteFallback />}>
        <SharedViewPage
          token={shareToken}
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setShareToken(null);
          }}
        />
      </Suspense>
    );
  }

  return (
    <div className="h-[100dvh] w-screen overflow-hidden bg-[#0d0d0d] text-neutral-100 flex flex-col font-sans selection:bg-neutral-700 selection:text-white">
      <ThreadNeedleCursor />
      {/* Universal Floating Glass Navbar */}
      {currentRoute !== 'editor' && (
        <Navbar
          currentRoute={currentRoute}
          setCurrentRoute={navigateTo}
          user={user}
          onLogout={handleLogout}
          onOpenNewProject={() => {
            if (!user) {
              navigateTo('login', 'Please sign in to create a new architecture.');
            } else {
              setNewProjectModalOpen(true);
            }
          }}
          onOpenVisualizer={handleLaunchVisualizer}
          onRequireAuth={(msg) => navigateTo('login', msg)}
        />
      )}

      {/* Dynamic View Routing with Access Guard */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <Suspense fallback={<RouteFallback />}>
          {currentRoute === 'landing' && (
          <LandingPage
            user={user}
            onLaunchEditor={handleLaunchVisualizer}
            onOpenDashboard={() => navigateTo('dashboard', 'Please sign in to view your projects.')}
            onGoToLogin={() => {
              setAuthNotice('');
              setCurrentRoute('login');
            }}
            onGoToRegister={() => {
              setAuthNotice('');
              setCurrentRoute('register');
            }}
          />
        )}

          {currentRoute === 'login' && (
          <LoginPage
            authNotice={authNotice}
            onLoginSuccess={handleLoginSuccess}
            onGoToRegister={() => {
              setAuthNotice('');
              setCurrentRoute('register');
            }}
            onGoHome={() => setCurrentRoute('landing')}
          />
        )}

          {currentRoute === 'register' && (
          <RegisterPage
            onRegisterSuccess={handleRegisterSuccess}
            onGoToLogin={() => {
              setAuthNotice('');
              setCurrentRoute('login');
            }}
            onGoHome={() => setCurrentRoute('landing')}
          />
        )}

          {currentRoute === 'dashboard' && user && (
          <DashboardPage
            projects={projects}
            onOpenProject={handleOpenProject}
            onOpenNewProject={() => setNewProjectModalOpen(true)}
            onDeleteProject={handleDeleteProject}
            onDuplicateProject={handleDuplicateProject}
          />
        )}

          {currentRoute === 'editor' && user && (
          <EditorPage
            project={activeProject}
            onProjectSaved={handleProjectSaved}
            onBackToDashboard={() => {
              setCurrentRoute('dashboard');
              loadProjectsFromAtlas();
            }}
          />
          )}
        </Suspense>
      </main>

      {/* New Project Modal */}
      {user && (
        <Suspense fallback={null}>
          <NewProjectModal
            isOpen={newProjectModalOpen}
            onClose={() => setNewProjectModalOpen(false)}
            onCreateProject={handleCreateProject}
          />
        </Suspense>
      )}

      {/* No Projects Found Modal */}
      <Modal
        isOpen={noProjectsModalOpen}
        onClose={() => setNoProjectsModalOpen(false)}
        title="Create a Project First"
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs select-none">
          <div className="flex items-start gap-3.5 p-4 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-300">
            <div className="p-2.5 rounded-xl bg-white/10 text-white shrink-0">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                No Architecture Projects Found
              </p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                You haven't created any architecture projects yet. Please create a project first before opening the Visualizer canvas.
              </p>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-neutral-800">
            <Button
              variant="ghost"
              onClick={() => setNoProjectsModalOpen(false)}
              className="text-neutral-400 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              variant="gpt"
              onClick={() => {
                setNoProjectsModalOpen(false);
                setNewProjectModalOpen(true);
              }}
              icon={Plus}
              className="!bg-white !text-neutral-900 hover:!bg-neutral-200 font-medium"
            >
              Create New Project
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
