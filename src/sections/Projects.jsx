import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectForm } from '../components/ProjectForm';
import { ProjectDetails } from '../components/ProjectDetails';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Reveal } from '../components/Reveal';
import { useProjects } from '../hooks/useProjects';
import { useToast } from '../context/ToastContext';
import { projectCategories } from '../data/projectCategories';

function matchesCategory(project, filter) {
  if (filter === 'All') return true;
  return project.category?.toLowerCase().includes(filter.toLowerCase());
}

function matchesSearch(project, query) {
  if (!query.trim()) return true;
  const haystack = [project.title, project.shortDescription, project.category, ...(project.technologies || [])]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query.trim().toLowerCase());
}

export function Projects() {
  const { projects, addProject, editProject, deleteProject } = useProjects();
  const { showToast } = useToast();

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [detailsProject, setDetailsProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesCategory(project, activeFilter) && matchesSearch(project, searchQuery)),
    [projects, activeFilter, searchQuery]
  );

  const openAddForm = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const openEditForm = (project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const handleFormSubmit = (data) => {
    if (editingProject) {
      editProject(editingProject.id, data);
      showToast('Project updated successfully.', 'success');
    } else {
      addProject(data);
      showToast('Project added successfully.', 'success');
    }
    closeForm();
  };

  const handleConfirmDelete = () => {
    if (!deletingProject) return;
    deleteProject(deletingProject.id);
    showToast('Project deleted.', 'success');
    setDeletingProject(null);
  };

  return (
    <section id="projects" className="section projects">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          description="A selection of things I've built. More are added as I complete them."
        />

        <div className="projects__toolbar">
          <div className="projects__search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search by title, technology or category..."
              aria-label="Search projects"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <Button onClick={openAddForm} icon={Plus} className="projects__add-btn">
            Add Project
          </Button>
        </div>

        <div className="projects__filters" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-chip ${activeFilter === category ? 'filter-chip--active' : ''}`}
              onClick={() => setActiveFilter(category)}
              aria-pressed={activeFilter === category}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="projects__empty">
            <p>No projects match your search or filter yet.</p>
          </div>
        ) : (
          <div className="projects__grid">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={Math.min(index, 6) * 60}>
                <ProjectCard
                  project={project}
                  onViewDetails={setDetailsProject}
                  onEdit={openEditForm}
                  onDelete={setDeletingProject}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={closeForm} title={editingProject ? 'Edit Project' : 'Add Project'} size="lg">
        <ProjectForm initialProject={editingProject} onSubmit={handleFormSubmit} onCancel={closeForm} />
      </Modal>

      <Modal isOpen={Boolean(detailsProject)} onClose={() => setDetailsProject(null)} title={detailsProject?.title || 'Project Details'} size="lg">
        <ProjectDetails project={detailsProject} />
      </Modal>

      <ConfirmDialog
        isOpen={Boolean(deletingProject)}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleConfirmDelete}
        title="Delete project?"
        message="Are you sure you want to delete this project?"
      />
    </section>
  );
}

export default Projects;
