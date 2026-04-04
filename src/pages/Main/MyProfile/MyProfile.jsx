/* eslint-disable react/no-unknown-property */
import { Facebook, FileText, Github, Link, Linkedin, Loader2, Pencil, Plus, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BASE_URL } from '../../../../baseUrl';



const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    profileImage: '',
    cvUrl: '',
    facebook: '',
    linkedin: '',
    github: '',
    skills: []
  });
  const [newSkill, setNewSkill] = useState({ name: '', iconURL: '' });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${BASE_URL}/my-profile`);
      const data = await response.json();

      if (data.success && data.data) {
        setProfile(data.data);
        setFormData({
          description: data.data.description || '',
          profileImage: data.data.profileImage || '',
          cvUrl: data.data.cvUrl || '',
          facebook: data.data.facebook || '',
          linkedin: data.data.linkedin || '',
          github: data.data.github || '',
          skills: data.data.skills || []
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    try {
      setSaving(true);
      const response = await fetch(`${BASE_URL}/my-profile/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setProfile(data.data);
        setEditing(false);
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addSkill = () => {
    if (newSkill.name.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, {
          name: newSkill.name.trim(),
          iconURL: newSkill.iconURL.trim() || undefined
        }]
      }));
      setNewSkill({ name: '', iconURL: '' });
    }
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Pencil className="w-4 h-4" />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => {
                setEditing(false);
                setFormData({
                  description: profile?.description || '',
                  profileImage: profile?.profileImage || '',
                  cvUrl: profile?.cvUrl || '',
                  facebook: profile?.facebook || '',
                  linkedin: profile?.linkedin || '',
                  github: profile?.github || '',
                  skills: profile?.skills || []
                });
                setNewSkill({ name: '', iconURL: '' });
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-start gap-6">
          <div className="flex-shrink-0">
            {formData.profileImage ? (
              <img
                src={formData.profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="w-16 h-16 text-gray-400" />
              </div>
            )}
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Profile Image URL</label>
                <input
                  type="text"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">About Me</h2>
        </div>
        {editing ? (
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows={6}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Write something about yourself..."
          />
        ) : (
          <p className="text-gray-700 whitespace-pre-wrap">{profile?.description || 'No description available'}</p>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">CV/Resume</h2>
        </div>
        {editing ? (
          <input
            type="text"
            name="cvUrl"
            value={formData.cvUrl}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://example.com/cv.pdf"
          />
        ) : formData.cvUrl ? (
          <a
            href={formData.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline flex items-center gap-2"
          >
            <Link className="w-4 h-4" />
            View CV
          </a>
        ) : (
          <p className="text-gray-500">No CV uploaded</p>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Social Links</h2>
        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Github className="w-4 h-4" />
              GitHub
            </label>
            {editing ? (
              <input
                type="text"
                name="github"
                value={formData.github}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://github.com/username"
              />
            ) : formData.github ? (
              <a href={formData.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {formData.github}
              </a>
            ) : (
              <p className="text-gray-500">Not set</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </label>
            {editing ? (
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://linkedin.com/in/username"
              />
            ) : formData.linkedin ? (
              <a href={formData.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {formData.linkedin}
              </a>
            ) : (
              <p className="text-gray-500">Not set</p>
            )}
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Facebook className="w-4 h-4" />
              Facebook
            </label>
            {editing ? (
              <input
                type="text"
                name="facebook"
                value={formData.facebook}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://facebook.com/username"
              />
            ) : formData.facebook ? (
              <a href={formData.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {formData.facebook}
              </a>
            ) : (
              <p className="text-gray-500">Not set</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills</h2>

        {editing && (
          <div className="space-y-3 mb-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Skill Name *
              </label>
              <input
                type="text"
                value={newSkill.name}
                onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., React, Python, Node.js"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Icon URL (optional)
              </label>
              <input
                type="text"
                value={newSkill.iconURL}
                onChange={(e) => setNewSkill(prev => ({ ...prev, iconURL: e.target.value }))}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/icon.svg"
              />
            </div>
            <button
              onClick={addSkill}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Skill
            </button>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {formData.skills.length > 0 ? (
            formData.skills.map((skill, index) => (
              <div
                key={index}
                className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-medium flex items-center gap-2"
              >
                {skill.iconURL && (
                  <img
                    src={skill.iconURL}
                    alt={skill.name}
                    className="w-4 h-4 object-contain"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
                {skill.name}
                {editing && (
                  <button
                    onClick={() => removeSkill(index)}
                    className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500">No skills added yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;