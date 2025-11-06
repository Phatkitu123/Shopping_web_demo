import React, { useState } from "react";
import { User, Mail, Phone, Shield, Edit2, Save, X } from "lucide-react";
import { useSelector } from "react-redux";
import { selectUser } from "../redux/features/userSlice";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const user = useSelector(selectUser);
  const [profile, setProfile] = useState({
    id: user?.id,
    email: user?.email,
    phone: user?.phone,
    role: user?.role,
  });

  const [editForm, setEditForm] = useState({ ...profile });

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm({ ...profile });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({ ...profile });
  };

  const handleSave = () => {
    setProfile({ ...editForm });
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      CUSTOMER: "bg-blue-100 text-blue-800",
      ADMIN: "bg-purple-100 text-purple-800",
      MANAGER: "bg-green-100 text-green-800",
    };
    return colors[role] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Profile</h1>
                <p className="text-blue-100 mt-1">
                  Manage your account information
                </p>
              </div>
            </div>
            {!isEditing && (
              <button
                onClick={handleEdit}
                className="bg-white text-indigo-600 px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-50 transition"
              >
                <Edit2 className="w-4 h-4" />
                <span>Edit</span>
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="space-y-6">
            {/* ID Field */}
            <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  User ID
                </label>
                <p className="text-lg text-gray-900 mt-1 font-mono">
                  {profile.id}
                </p>
              </div>
            </div>

            {/* Email Field */}
            <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full text-lg text-gray-900 mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-lg text-gray-900 mt-1">{profile.email}</p>
                )}
              </div>
            </div>

            {/* Phone Field */}
            <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full text-lg text-gray-900 mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <p className="text-lg text-gray-900 mt-1">{profile.phone}</p>
                )}
              </div>
            </div>

            {/* Role Field */}
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                  Role
                </label>
                <div className="mt-2">
                  <span
                    className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${getRoleBadgeColor(
                      profile.role
                    )}`}
                  >
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex space-x-3 mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={handleSave}
                className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-indigo-700 transition font-semibold"
              >
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-200 transition font-semibold"
              >
                <X className="w-5 h-5" />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
