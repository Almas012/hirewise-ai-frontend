import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile, deleteProfile } from "../api/jobseeker.api";
import { getAllJobs, applyToJob } from "../api/jobs.api";
import api from "../api/axios";
import { Loader2, User, MapPin, Briefcase, Search, X, Clock, Building, Edit2, Trash2, Save, LogOut, Brain, Sparkles, Target, CheckCircle, XCircle, TrendingUp, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const JobSeekerDashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [pageLoading, setPageLoading] = useState(true); // For initial auth check
  const [jobsLoading, setJobsLoading] = useState(false); // For job search/filtering
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    role: "",
    location: "",
  });
  const [applying, setApplying] = useState(null);

  // Fetch Profile and Initial Jobs
  useEffect(() => {
    const fetchData = async () => {
      // 1. Check for a valid profile first.
      try {
        const response = await getProfile();
        const profileData = response.data || response;
        
        if (!profileData || !profileData.resume_path) {
          navigate("/profile", { replace: true });
          return;
        }
        setProfile(profileData);
      } catch (error) {
        console.error("Error fetching profile, redirecting:", error);
        navigate("/profile", { replace: true });
        return; // Stop execution if profile check fails
      }

      // 2. If profile is valid, fetch initial jobs.
      setJobsLoading(true);
      try {
        const jobsData = await getAllJobs();
        setJobs(jobsData.data || []);
      } catch (error) {
        console.error("Error fetching initial jobs:", error);
        // Don't redirect, just show an empty state for jobs.
        setJobs([]);
      } finally {
        setPageLoading(false); // Page is ready to be displayed
        setJobsLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  // Handle Filter Change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Search Jobs
  const handleSearch = async (e) => {
    e.preventDefault();
    setJobsLoading(true);
    try {
      // Clean filters to remove empty strings
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== "")
      );
      const response = await getAllJobs(activeFilters);
      setJobs(response.data || []);
    } catch (error) {
      console.error("Error searching jobs:", error);
    } finally {
      setJobsLoading(false);
    }
  };

  const handleViewMore = (job) => {
    setSelectedJob(job);
    setIsDetailsModalOpen(true);
  };

  const handleDetailsModalClose = () => {
    setIsDetailsModalOpen(false);
    setTimeout(() => setSelectedJob(null), 300);
  };

  // Apply to Job
  const handleApply = async (jobId) => {
    setApplying(jobId);
    try {
      await applyToJob(jobId);
      alert("Application submitted successfully!");
    } catch (error) {
      console.error("Error applying to job:", error);
      alert(error.response?.data?.detail || "Failed to apply to job.");
    } finally {
      setApplying(null);
    }
  };

  const handleEditClick = () => {
    setEditData({ ...profile });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData(null);
  };

  const handleSaveProfile = async () => {
    try {
      const updated = await updateProfile(editData);
      setProfile(updated);
      setIsEditing(false);
    } catch (error) {
      alert("Failed to update profile: " + error.message);
    }
  };

  const handleDeleteProfile = async () => {
    if (window.confirm("Are you sure you want to delete your profile? This action cannot be undone.")) {
      try {
        await deleteProfile();
        navigate("/profile");
      } catch (error) {
        alert("Failed to delete profile: " + error.message);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/", { replace: true });
  };

  const trendingRoles = [
    "Software Engineer",
    "Data Scientist",
    "Product Manager",
    "UX Designer",
    "DevOps Engineer",
    "Marketing Specialist",
  ];

  // Render a full-page loader only during the initial profile check.
  // This prevents the UI from flickering before a potential redirect.
  if (pageLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Briefcase size={24} />
             </div>
             <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Job Dashboard</h1>
          </div>
          
          <button 
            onClick={() => setIsProfileOpen(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors relative group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all">
               <User size={20} />
            </div>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 ">
        {/* Top Section - Trending Roles */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full"></span>
            Trending Roles
          </h2>
          <div className="flex flex-wrap gap-3">
            {trendingRoles.map((role, index) => (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                key={index}
                onClick={() => {
                    setFilters({ ...filters, role: role });
                }}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all shadow-sm"
              >
                {role}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Filter Section */}
        <section className="mb-10">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-5 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        name="search"
                        placeholder="Search by job title, keywords..." 
                        value={filters.search}
                        onChange={handleFilterChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white focus:border-primary focus:ring-0 rounded-xl transition-all"
                    />
                </div>
                <div className="md:col-span-3 relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        name="role"
                        placeholder="Role" 
                        value={filters.role}
                        onChange={handleFilterChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white focus:border-primary focus:ring-0 rounded-xl transition-all"
                    />
                </div>
                <div className="md:col-span-3 relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                        type="text" 
                        name="location"
                        placeholder="Location" 
                        value={filters.location}
                        onChange={handleFilterChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border-transparent focus:bg-white focus:border-primary focus:ring-0 rounded-xl transition-all"
                    />
                </div>
                <div className="md:col-span-1">
                    <button type="submit" className="w-full h-full bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold transition-colors flex items-center justify-center shadow-lg shadow-primary/30">
                        <Search size={24} />
                    </button>
                </div>
            </form>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Listings Section */}
          <section className="lg:col-span-2">
            <div className="flex justify-between items-end mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recommended Jobs</h2>
                <span className="text-sm text-gray-500">{jobs.length} jobs found</span>
            </div>

            {jobsLoading ? (
              <div className="flex justify-center py-20">
                  <Loader2 className="animate-spin text-primary" size={40} />
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <JobListItem
                    key={job.id}
                    job={job}
                    onViewMore={() => handleViewMore(job)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                      <Search size={24} />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
                  <p className="text-gray-500">Try adjusting your search filters</p>
              </div>
            )}
          </section>

          {/* Advertisement Sidebar */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-4 text-gray-800">Featured Company</h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Building className="text-gray-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700">Ad-Space Inc.</p>
                    <p className="text-sm text-gray-500">Promote your company here.</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Profile Drawer */}
      <AnimatePresence>
        {isProfileOpen && (
            <>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsProfileOpen(false)}
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                />
                <motion.aside 
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto"
                >
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-bold text-gray-900">{isEditing ? "Edit Profile" : "My Profile"}</h2>
                            <div className="flex gap-2">
                                {isEditing ? (
                                    <>
                                        <button onClick={handleSaveProfile} className="p-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-full transition-colors" title="Save">
                                            <Save size={20} />
                                        </button>
                                        <button onClick={handleCancelEdit} className="p-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-full transition-colors" title="Cancel">
                                            <X size={20} />
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={handleEditClick} className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-full transition-colors" title="Edit">
                                            <Edit2 size={20} />
                                        </button>
                                        <button onClick={handleDeleteProfile} className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-full transition-colors" title="Delete">
                                            <Trash2 size={20} />
                                        </button>
                                        <button onClick={() => setIsProfileOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                            <X size={24} className="text-gray-500" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 shadow-lg">
                                {profile?.full_name ? profile.full_name.charAt(0).toUpperCase() : "U"}
                            </div>
                            {isEditing ? (
                                <div className="space-y-3">
                                    <input 
                                        type="text" 
                                        value={editData?.full_name || ""} 
                                        onChange={(e) => setEditData({...editData, full_name: e.target.value})}
                                        className="w-full text-center text-xl font-bold text-gray-900 border-b border-gray-300 focus:border-primary focus:outline-none pb-1"
                                        placeholder="Full Name"
                                    />
                                    <input 
                                        type="email" 
                                        value={editData?.email || ""} 
                                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                                        className="w-full text-center text-gray-500 border-b border-gray-300 focus:border-primary focus:outline-none pb-1"
                                        placeholder="Email"
                                    />
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold text-gray-900">{profile?.full_name || "Job Seeker"}</h3>
                                    <p className="text-gray-500">{profile?.email}</p>
                                </>
                            )}
                        </div>

                        <div className="space-y-6">
                            <div className="bg-gray-50 p-4 rounded-2xl">
                                <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Details</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">User ID</span>
                                        <span className="font-medium text-gray-900">{profile?.user_id}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Phone</span>
                                        {isEditing ? (
                                            <input 
                                                type="text" 
                                                value={editData?.phone || ""} 
                                                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                                                className="text-right font-medium text-gray-900 bg-transparent border-b border-gray-300 focus:border-primary focus:outline-none w-32"
                                            />
                                        ) : (
                                            <span className="font-medium text-gray-900">{profile?.phone || "N/A"}</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Skills</h4>
                                {isEditing ? (
                                    <textarea 
                                        value={editData?.skills?.join(", ") || ""} 
                                        onChange={(e) => setEditData({...editData, skills: e.target.value.split(",").map(s => s.trim())})}
                                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                                        rows={4}
                                        placeholder="Enter skills separated by commas"
                                    />
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {profile?.skills && profile.skills.length > 0 ? (
                                            profile.skills.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg">
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="text-gray-500 text-sm">No skills listed</p>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            {profile?.resume_path && (
                                <div className="pt-4 border-t border-gray-100">
                                    <a 
                                        href={`http://127.0.0.1:8000/${profile.resume_path}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full py-3 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                                    >
                                        <Briefcase size={18} /> View Resume
                                    </a>
                                </div>
                            )}
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-200">
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center gap-2 w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
                            >
                                <LogOut size={18} /> Logout
                            </button>
                        </div>
                    </div>
                </motion.aside>
            </>
        )}
      </AnimatePresence>

      {/* Job Details Modal */}
      <AnimatePresence>
        {isDetailsModalOpen && selectedJob && (
          <JobDetailsModal
            job={selectedJob}
            onClose={handleDetailsModalClose}
            onApply={handleApply}
            applying={applying}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const JobListItem = ({ job, onViewMore }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all group"
    >
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
          <Briefcase size={32} />
        </div>
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm text-gray-600 font-medium">
                {job.recruiter?.company_name || "Company Confidential"}
              </p>
            </div>
            <button
              onClick={onViewMore}
              className="px-5 py-2.5 bg-primary/10 text-primary text-sm font-semibold rounded-lg hover:bg-primary hover:text-white transition-all whitespace-nowrap"
            >
              View More
            </button>
          </div>
          <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mt-3">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} />
              <span>{job.location || "Not specified"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{job.job_type}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const JobDetailsModal = ({ job, onClose, onApply, applying }) => {
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError(null);
    try {
      const response = await api.post(`/jobs/${job.id}/analyze-fit`);
      setAnalysis(response.data);
    } catch (err) {
      console.error("Analysis failed", err);
      setError(err.response?.data?.detail || "Failed to analyze job fit. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex-shrink-0 p-6 border-b border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
              <p className="text-md text-gray-600 mt-1">
                {job.recruiter?.company_name || "Company Confidential"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500 mt-4">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{job.location || "Not specified"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase size={16} />
              <span>{job.job_type}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* AI Analysis Section */}
          {!analysis && !analyzing && (
            <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
                  <Brain className="text-indigo-600" size={20} />
                  AI Fit Analysis
                </h3>
                <p className="text-indigo-700 text-sm mt-1">
                  Get an instant ATS score and role fit assessment.
                </p>
              </div>
              <button
                onClick={handleAnalyze}
                className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 flex items-center gap-2 whitespace-nowrap"
              >
                <Sparkles size={18} /> Check Match
              </button>
            </div>
          )}

          {analyzing && (
            <div className="bg-gray-50 rounded-xl p-8 flex flex-col items-center justify-center text-center border border-gray-100">
              <Loader2 className="animate-spin text-indigo-600 mb-3" size={32} />
              <p className="text-gray-600 font-medium">Analyzing your profile against this job...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 flex items-start gap-2">
              <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {analysis && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
            >
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Brain size={20} /> Analysis Result
                  </h3>
                  <div className="flex gap-6 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                    <div className="text-center">
                      <div className="text-2xl font-bold">{analysis.role_fit_score}%</div>
                      <div className="text-[10px] opacity-80 uppercase tracking-wider font-medium">Role Fit</div>
                    </div>
                    <div className="w-px bg-white/20"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{analysis.ats_score}%</div>
                      <div className="text-[10px] opacity-80 uppercase tracking-wider font-medium">ATS Score</div>
                    </div>
                  </div>
                </div>
                <p className="text-white/90 text-sm leading-relaxed border-t border-white/10 pt-4">
                  {analysis.summary}
                </p>
              </div>

              <div className="p-5 space-y-6 bg-gray-50/50">
                {/* Keywords */}
                <div>
                  <h4 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                    <Target size={14} /> Keyword Match
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keyword_analysis.map((k, i) => (
                      <span
                        key={i}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border flex items-center gap-1.5 ${
                          k.found
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-gray-50 text-gray-500 border-gray-200 opacity-70"
                        }`}
                      >
                        {k.found ? <CheckCircle size={12} /> : <XCircle size={12} />}
                        {k.keyword}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Strengths */}
                  <div>
                    <h4 className="text-xs font-bold text-green-700 mb-3 uppercase tracking-wider flex items-center gap-2">
                      <TrendingUp size={14} /> Strengths
                    </h4>
                    <ul className="space-y-2">
                      {analysis.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={14} />
                          <span className="leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements */}
                  <div>
                    <h4 className="text-xs font-bold text-amber-700 mb-3 uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle size={14} /> Improvements
                    </h4>
                    <ul className="space-y-2">
                      {analysis.areas_for_improvement.map((s, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0 mt-1.5"></div>
                          <span className="leading-snug">{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">Job Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
              {job.description}
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800 mb-3">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills_required?.split(",").map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-lg"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => onApply(job.id)}
            disabled={applying === job.id}
            className="w-full py-3 rounded-xl font-semibold text-base transition-all bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/30"
          >
            {applying === job.id ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" size={20} /> Applying...
              </span>
            ) : "Apply Now"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default JobSeekerDashboard;