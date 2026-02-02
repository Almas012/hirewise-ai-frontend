import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, User, Mail, Phone, Plus, Trash2, Loader2, CheckCircle, AlertCircle, Sparkles, Building, Book, Calendar, ArrowRight } from 'lucide-react';
import { getProfile, uploadResume, parseResume, submitProfile } from '../api/jobseeker.api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const InputField = ({ icon: Icon, label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative">
            {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />}
            <input {...props} className={`w-full py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-colors ${Icon ? 'pl-10' : 'px-3'}`} />
        </div>
    </div>
);

const DynamicSection = ({ section, title, icon: Icon, fields, data, onAdd, onRemove, onChange }) => (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-primary-dark flex items-center gap-2"><Icon size={22}/> {title}</h3>
            <button type="button" onClick={() => onAdd(section)} className="text-primary hover:text-primary-dark font-semibold flex items-center gap-1"><Plus size={16}/> Add</button>
        </div>
        <div className="space-y-6">
            {data.map((item, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg space-y-3 relative">
                    <button type="button" onClick={() => onRemove(section, index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
                    {Object.entries(fields).map(([fieldName, fieldLabel]) => (
                        <InputField 
                            key={fieldName}
                            label={fieldLabel}
                            name={`${section}-${index}-${fieldName}`}
                            value={item[fieldName] || ''}
                            onChange={(e) => onChange(section, index, fieldName, e.target.value)}
                        />
                    ))}
                    {item.description !== undefined && (
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea 
                                value={item.description}
                                onChange={(e) => onChange(section, index, 'description', e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-colors text-sm"
                                rows={3}
                            />
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
);

const Profile = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0); // 0: loading, 1: upload, 2: review
    const [profileData, setProfileData] = useState({
        full_name: '', email: '', phone: '',
        skills: [],
        experience: [],
        education: [],
        resume_path: null,
    });
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [isParsing, setIsParsing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await getProfile();
                const profileData = response.data || response;
                if (profileData && profileData.resume_path) {
                    navigate('/job-seeker', { replace: true });
                } else {
                    setStep(1);
                }
            } catch (err) {
                setStep(1);
            }
        };
        fetchProfile();
    }, [navigate]);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === "application/pdf") {
            setFile(selectedFile);
            setFileName(selectedFile.name);
            setError(null);
        } else {
            setError("Please select a PDF file.");
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a resume to upload.");
            return;
        }
        setIsUploading(true);
        setError(null);
        // Clear previous data to ensure no stale info is shown
        setProfileData({
            full_name: '', email: '', phone: '',
            skills: [],
            experience: [],
            education: [],
            resume_path: null,
        });
        try {
            await uploadResume(file);
            setIsUploading(false);
            setIsParsing(true);
            const parsedData = await parseResume();
            const fullProfileResponse = await getProfile();
            setProfileData({
                full_name: parsedData.full_name || '',
                email: parsedData.email || '',
                phone: parsedData.phone || '',
                skills: parsedData.skills || [],
                experience: parsedData.experience || [],
                education: parsedData.education || [],
                resume_path: fullProfileResponse?.data?.resume_path || fullProfileResponse?.resume_path || null,
            });
            setStep(2);
        } catch (err) {
            setError(err.message || "An error occurred.");
        } finally {
            setIsUploading(false);
            setIsParsing(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            await submitProfile(profileData);
            navigate('/job-seeker', { replace: true });
        } catch (err) {
            setError(err.message || "Failed to save profile.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFieldChange = (section, index, field, value) => {
        const newData = { ...profileData };
        newData[section][index][field] = value;
        setProfileData(newData);
    };

    const addField = (section) => {
        const newData = { ...profileData };
        const newItem = section === 'experience' 
            ? { role: '', company: '', duration: '', description: '' }
            : { degree: '', university: '', year: '' };
        newData[section] = [...newData[section], newItem];
        setProfileData(newData);
    };

    const removeField = (section, index) => {
        const newData = { ...profileData };
        newData[section] = newData[section].filter((_, i) => i !== index);
        setProfileData(newData);
    };

    const renderStep = () => {
        switch (step) {
            case 0:
                return <div className="flex justify-center items-center h-96"><Loader2 className="animate-spin text-primary" size={48} /></div>;
            case 1:
                return (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                        <h2 className="text-3xl font-bold text-primary-dark mb-2">Upload Your Resume</h2>
                        <p className="text-gray-500 mb-8">Let our AI do the heavy lifting. Upload your PDF resume to get started.</p>
                        <div 
                            className="w-full max-w-lg mx-auto border-2 border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-all"
                            onClick={() => fileInputRef.current.click()}
                        >
                            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf" className="hidden" />
                            {isUploading ? (
                                <Loader2 className="animate-spin text-primary h-16 w-16 mb-4" />
                            ) : (
                                <UploadCloud className="text-gray-400 h-16 w-16 mb-4" />
                            )}
                            {fileName ? (
                                <p className="text-gray-700 font-medium">{fileName}</p>
                            ) : (
                                <p className="text-gray-500">Drag & drop or <span className="text-primary font-semibold">browse</span> to upload</p>
                            )}
                            <p className="text-xs text-gray-400 mt-2">PDF only, max 5MB</p>
                        </div>
                        {error && <p className="text-red-500 mt-4">{error}</p>}
                        <button onClick={handleUpload} disabled={isUploading || !file} className="mt-8 bg-primary text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2 mx-auto">
                            {isUploading ? <><Loader2 className="animate-spin" /> Uploading...</> : <>Upload & Continue <ArrowRight /></>}
                        </button>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-primary-dark mb-2">Review Your Profile</h2>
                            <p className="text-gray-500 flex items-center justify-center gap-2">
                                <Sparkles className="text-yellow-500" size={20}/> We've pre-filled your details using AI. Please review and make any changes.
                            </p>
                            <button 
                                onClick={() => setStep(1)} 
                                className="mt-4 text-sm text-gray-500 hover:text-primary underline transition-colors"
                            >
                                Upload a different resume
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            {/* Personal Details */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-primary-dark mb-6">Personal Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputField icon={User} label="Full Name" name="full_name" value={profileData.full_name} onChange={(e) => setProfileData({...profileData, full_name: e.target.value})} />
                                    <InputField icon={Mail} label="Email" name="email" type="email" value={profileData.email} onChange={(e) => setProfileData({...profileData, email: e.target.value})} />
                                    <InputField icon={Phone} label="Phone" name="phone" value={profileData.phone} onChange={(e) => setProfileData({...profileData, phone: e.target.value})} />
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-primary-dark mb-6">Skills</h3>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {profileData.skills.map((skill, i) => <span key={i} className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}
                                </div>
                                <InputField label="Add or edit skills (comma-separated)" name="skills" value={profileData.skills.join(', ')} onChange={(e) => setProfileData({...profileData, skills: e.target.value.split(',').map(s => s.trim())})} />
                            </div>

                            {/* Experience & Education */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <DynamicSection section="experience" title="Work Experience" icon={Building} fields={{role: 'Role', company: 'Company', duration: 'Duration'}} data={profileData.experience} onAdd={addField} onRemove={removeField} onChange={handleFieldChange} />
                                <DynamicSection section="education" title="Education" icon={Book} fields={{degree: 'Degree', university: 'University', year: 'Year'}} data={profileData.education} onAdd={addField} onRemove={removeField} onChange={handleFieldChange} />
                            </div>

                            {error && <p className="text-red-500 text-center">{error}</p>}

                            <div className="text-center pt-6">
                                <button type="submit" disabled={isSubmitting} className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl disabled:bg-gray-400 flex items-center gap-2 mx-auto">
                                    {isSubmitting ? <><Loader2 className="animate-spin" /> Saving...</> : 'Save & Complete Profile'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                );
            default:
                return <div>Something went wrong.</div>;
        }
    };


    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <main className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                        >
                            {isParsing ? (
                                <div className="text-center flex flex-col items-center justify-center h-96">
                                    <Loader2 className="animate-spin text-primary h-16 w-16 mb-4" />
                                    <h2 className="text-2xl font-bold text-primary-dark">AI is analyzing your resume...</h2>
                                    <p className="text-gray-500">This might take a moment.</p>
                                </div>
                            ) : renderStep()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Profile;
