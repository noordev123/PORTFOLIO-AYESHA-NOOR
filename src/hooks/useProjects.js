import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/generateId';
import { initialProjects } from '../data/initialProjects';

const STORAGE_KEY = 'ayesha_portfolio_projects';

// Manages the project list: load, add, edit, delete, persisted to localStorage.
// Swapping this hook's internals for API calls later won't require any
// changes to the components that consume it.
export function useProjects() {
  const [projects, setProjects] = useLocalStorage(STORAGE_KEY, initialProjects);

  const addProject = useCallback(
    (projectData) => {
      const newProject = {
        ...projectData,
        id: generateId('project'),
      };
      setProjects((prev) => [newProject, ...prev]);
      return newProject;
    },
    [setProjects]
  );

  const editProject = useCallback(
    (id, updates) => {
      setProjects((prev) => prev.map((project) => (project.id === id ? { ...project, ...updates, id } : project)));
    },
    [setProjects]
  );

  const deleteProject = useCallback(
    (id) => {
      setProjects((prev) => prev.filter((project) => project.id !== id));
    },
    [setProjects]
  );

  return { projects, addProject, editProject, deleteProject };
}

export default useProjects;
