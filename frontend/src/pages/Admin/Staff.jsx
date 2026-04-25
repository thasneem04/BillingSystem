import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../../components/AdminLayout';
import { toast } from 'react-toastify';
import { Edit2, Loader2, Trash2, X } from 'lucide-react';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Staff = () => {
  const [staffList, setStaffList] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  const isEditing = Boolean(editingId);

  const refreshStaff = async () => {
    setIsLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get(`${BASE_URL}/api/auth/staff`, config);
      setStaffList(data);
    } catch {
      toast.error('Failed to load staff');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

    axios.get(`${BASE_URL}/api/auth/staff`, config)
      .then(({ data }) => {
        if (isMounted) setStaffList(data);
      })
      .catch(() => {
        if (isMounted) toast.error('Failed to load staff');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [userInfo.token]);

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', password: '' });
  };

  const handleEdit = (staff) => {
    setEditingId(staff._id);
    setFormData({ name: staff.name, email: staff.email, password: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      if (isEditing) {
        const payload = {
          name: formData.name,
          email: formData.email,
          ...(formData.password ? { password: formData.password } : {})
        };
        await axios.put(`${BASE_URL}/api/auth/staff/${editingId}`, payload, config);
        toast.success('Staff Updated');
      } else {
        await axios.post(`${BASE_URL}/api/auth/staff`, formData, config);
        toast.success('Staff Added');
      }
      resetForm();
      refreshStaff();
    } catch (error) {
      toast.error(error.response?.data?.message || `Error ${isEditing ? 'updating' : 'adding'} staff`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`${BASE_URL}/api/auth/staff/${id}`, config);
        toast.success('Staff Deleted');
        if (editingId === id) resetForm();
        refreshStaff();
      } catch {
        toast.error('Error deleting staff');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Manage Staff</h1>
      </div>
      
      <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm mb-8 border border-gray-100">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
            {isEditing ? 'Update Staff' : 'Add New Staff'}
          </h2>
          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-200 sm:w-auto"
            >
              <X size={16} /> Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 min-[481px]:grid-cols-2 md:grid-cols-4 md:items-end">
          <label className="flex min-w-0 flex-col">
            <span className="mb-1 text-sm font-medium text-gray-600">Name</span>
            <input
              type="text"
              placeholder="Staff name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full min-w-0 rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary"
              required
            />
          </label>
          <label className="flex min-w-0 flex-col">
            <span className="mb-1 text-sm font-medium text-gray-600">Email</span>
            <input
              type="email"
              placeholder="staff@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full min-w-0 rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary"
              required
            />
          </label>
          <label className="flex min-w-0 flex-col">
            <span className="mb-1 text-sm font-medium text-gray-600">Password</span>
            <input
              type="password"
              placeholder={isEditing ? 'Leave blank to keep current' : 'Password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full min-w-0 rounded-lg border px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary"
              required={!isEditing}
            />
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
          >
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            {isEditing ? 'Update Staff' : 'Add Staff'}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="flex items-center justify-between border-b bg-gray-50 px-4 py-4 sm:px-6">
          <h2 className="font-semibold text-gray-700">Staff Members ({staffList.length})</h2>
          {isLoading && <Loader2 size={18} className="animate-spin text-blue-500" />}
        </div>
        <div className="overflow-x-auto">
        <table className="min-w-[640px] divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {staffList.map((staff) => (
              <tr key={staff._id} className="transition hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{staff.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{staff.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(staff)}
                    className="rounded-lg bg-blue-50 p-2 text-blue-500 transition hover:bg-blue-100 hover:text-blue-700"
                    title="Edit staff"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(staff._id)}
                    className="rounded-lg bg-red-50 p-2 text-red-500 transition hover:bg-red-100 hover:text-red-700"
                    title="Delete staff"
                  >
                    <Trash2 size={18} />
                  </button>
                  </div>
                </td>
              </tr>
            ))}
            {staffList.length === 0 && (
              <tr><td colSpan="3" className="px-6 py-8 text-center text-gray-500">{isLoading ? 'Loading staff...' : 'No staff found'}</td></tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Staff;
