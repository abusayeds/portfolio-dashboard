import { Edit, Eye, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BASE_URL } from '../../../../baseUrl';

export default function ProjectManager() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [viewProject, setViewProject] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [currentProject, setCurrentProject] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        images: '',
        frontendTechnology: '',
        backendTechnology: '',
        designTechnology: '',
        projectLiveLink: '',
        serverLiveLink: '',
        githubClientCodeLink: '',
        githubServerCodeLink: '',
        description: '',
        commit: '',
        title: '',
        pages: '',
        projectOverViewVideoLink: ''
    });

    useEffect(() => {
        fetchAllProjects();
    }, []);

    const fetchAllProjects = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${BASE_URL}/my-projects/all-project`);
            const data = await response.json();
            setProjects(data.data || data);
        } catch (error) {
            alert('Failed to fetch projects: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const url = editMode
                ? `${BASE_URL}/my-projects/update-project/${currentProject._id}`
                : `${BASE_URL}/my-projects/create-project`;

            const response = await fetch(url, {
                method: editMode ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert(editMode ? 'Project updated successfully!' : 'Project created successfully!');
                setShowModal(false);
                setEditMode(false);
                resetForm();
                fetchAllProjects();
            } else {
                alert('Failed to save project');
            }
        } catch (error) {
            alert('Error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteProject = async (id) => {
        if (!window.confirm('Are you sure you want to delete this project?')) return;

        setLoading(true);
        try {
            const response = await fetch(`${BASE_URL}/my-projects/delete-project/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                alert('Project deleted successfully!');
                fetchAllProjects();
            } else {
                alert('Failed to delete project');
            }
        } catch (error) {
            alert('Error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const openCreateModal = () => {
        resetForm();
        setEditMode(false);
        setShowModal(true);
    };

    const openEditModal = (project) => {
        setCurrentProject(project);
        setFormData({
            name: project.name || '',
            images: project.images || '',
            frontendTechnology: project.frontendTechnology || '',
            backendTechnology: project.backendTechnology || '',
            designTechnology: project.designTechnology || '',
            projectLiveLink: project.projectLiveLink || '',
            serverLiveLink: project.serverLiveLink || '',
            githubClientCodeLink: project.githubClientCodeLink || '',
            githubServerCodeLink: project.githubServerCodeLink || '',
            description: project.description || '',
            commit: project.commit || '',
            title: project.title || '',
            pages: project.pages || '',
            projectOverViewVideoLink: project.projectOverViewVideoLink || ''
        });
        setEditMode(true);
        setShowModal(true);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            images: '',
            frontendTechnology: '',
            backendTechnology: '',
            designTechnology: '',
            projectLiveLink: '',
            serverLiveLink: '',
            githubClientCodeLink: '',
            githubServerCodeLink: '',
            description: '',
            commit: '',
            title: '',
            pages: '',
            projectOverViewVideoLink: ''
        });
        setCurrentProject(null);
    };

    const viewProjectDetails = (project) => {
        setViewProject(project);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Project Manager</h1>
                    <button
                        onClick={openCreateModal}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition"
                    >
                        <Plus size={20} /> Create Project
                    </button>
                </div>

                {loading && projects.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div key={project._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                                <img
                                    src={project.images}
                                    alt={project.name}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-5">
                                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{project.title}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

                                    <div className="flex gap-2 mb-4">
                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{project.frontendTechnology}</span>
                                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">{project.backendTechnology}</span>
                                    </div>

                                    <div className="flex justify-between items-center">
                                        <button
                                            onClick={() => viewProjectDetails(project)}
                                            className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                        >
                                            <Eye size={18} /> View
                                        </button>
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => openEditModal(project)}
                                                className="text-yellow-600 hover:text-yellow-800"
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProject(project._id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {showModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">
                                        {editMode ? 'Edit Project' : 'Create New Project'}
                                    </h2>
                                    <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                                        <X size={24} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Name*</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Title*</label>
                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL*</label>
                                        <input
                                            type="text"
                                            name="images"
                                            value={formData.images}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Frontend Technology*</label>
                                        <input
                                            type="text"
                                            name="frontendTechnology"
                                            value={formData.frontendTechnology}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Backend Technology*</label>
                                        <input
                                            type="text"
                                            name="backendTechnology"
                                            value={formData.backendTechnology}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Design Technology*</label>
                                        <input
                                            type="text"
                                            name="designTechnology"
                                            value={formData.designTechnology}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Live Link*</label>
                                        <input
                                            type="text"
                                            name="projectLiveLink"
                                            value={formData.projectLiveLink}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Server Live Link</label>
                                        <input
                                            type="text"
                                            name="serverLiveLink"
                                            value={formData.serverLiveLink}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Client Code Link*</label>
                                        <input
                                            type="text"
                                            name="githubClientCodeLink"
                                            value={formData.githubClientCodeLink}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Server Code Link</label>
                                        <input
                                            type="text"
                                            name="githubServerCodeLink"
                                            value={formData.githubServerCodeLink}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Commit*</label>
                                        <input
                                            type="text"
                                            name="commit"
                                            value={formData.commit}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Pages*</label>
                                        <input
                                            type="text"
                                            name="pages"
                                            value={formData.pages}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Overview Video Link</label>
                                        <input
                                            type="text"
                                            name="projectOverViewVideoLink"
                                            value={formData.projectOverViewVideoLink}
                                            onChange={handleInputChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description*</label>
                                        <textarea
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows="4"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                                    >
                                        {loading ? 'Saving...' : editMode ? 'Update Project' : 'Create Project'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {viewProject && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">{viewProject.title}</h2>
                                    <button onClick={() => setViewProject(null)} className="text-gray-500 hover:text-gray-700">
                                        <X size={24} />
                                    </button>
                                </div>

                                <img
                                    src={viewProject.images}
                                    alt={viewProject.name}
                                    className="w-full h-64 object-cover rounded-lg mb-6"
                                />

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold text-gray-700">Project Name</h3>
                                        <p className="text-gray-600">{viewProject.name}</p>
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-700">Description</h3>
                                        <p className="text-gray-600">{viewProject.description}</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <h3 className="font-semibold text-gray-700">Frontend</h3>
                                            <p className="text-gray-600">{viewProject.frontendTechnology}</p>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-700">Backend</h3>
                                            <p className="text-gray-600">{viewProject.backendTechnology}</p>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-700">Design</h3>
                                            <p className="text-gray-600">{viewProject.designTechnology}</p>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-700">Pages</h3>
                                            <p className="text-gray-600">{viewProject.pages}</p>
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-gray-700 mb-2">Links</h3>
                                        <div className="space-y-2">
                                            <a href={viewProject.projectLiveLink} target="_blank" rel="noopener noreferrer"
                                                className="block text-blue-600 hover:underline">
                                                Live Project →
                                            </a>
                                            {viewProject.serverLiveLink && (
                                                <a href={viewProject.serverLiveLink} target="_blank" rel="noopener noreferrer"
                                                    className="block text-blue-600 hover:underline">
                                                    Server Link →
                                                </a>
                                            )}
                                            <a href={viewProject.githubClientCodeLink} target="_blank" rel="noopener noreferrer"
                                                className="block text-blue-600 hover:underline">
                                                GitHub Client →
                                            </a>
                                            {viewProject.githubServerCodeLink && (
                                                <a href={viewProject.githubServerCodeLink} target="_blank" rel="noopener noreferrer"
                                                    className="block text-blue-600 hover:underline">
                                                    GitHub Server →
                                                </a>
                                            )}
                                            {viewProject.projectOverViewVideoLink && (
                                                <a href={viewProject.projectOverViewVideoLink} target="_blank" rel="noopener noreferrer"
                                                    className="block text-blue-600 hover:underline">
                                                    Overview Video →
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}