import React, { useState, useEffect } from 'react';
import { registerForCourse } from '../services/api';
import { CheckCircle2, AlertTriangle, Send, User, Mail, Phone, School, Award, Calendar, MessageSquare, Loader2 } from 'lucide-react';

const Register = ({ selectedCourse, setSelectedCourse, showToast }) => {
  // Form fields state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year: '',
    course: '',
    message: '',
  });

  // Validation errors state
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Pre-populate course choice if student routes from specific course card
  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, course: selectedCourse }));
    }
  }, [selectedCourse]);

  const courses = [
    'Full Stack Development',
    'React Development',
    'Node.js Backend Development',
    'Python Programming',
    'UI/UX Design',
    'Artificial Intelligence',
  ];

  const years = [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year',
    'Postgraduate / Master\'s',
  ];

  // Helper validators
  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'name':
        if (!value.trim()) error = 'Full Name is required';
        break;
      case 'email':
        if (!value.trim()) {
          error = 'Email Address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please provide a valid email format';
        }
        break;
      case 'phone':
        if (!value.trim()) {
          error = 'Phone Number is required';
        } else if (!/^\+?[0-9\s\-()]{10,20}$/.test(value)) {
          error = 'Provide a valid phone number (at least 10 digits)';
        }
        break;
      case 'college':
        if (!value.trim()) error = 'College Name is required';
        break;
      case 'department':
        if (!value.trim()) error = 'Department Name is required';
        break;
      case 'year':
        if (!value) error = 'Please select your Year of Study';
        break;
      case 'course':
        if (!value) error = 'Please select a training program';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (submitAttempted) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const tempErrors = {};
    Object.keys(formData).forEach((key) => {
      if (key !== 'message') {
        const err = validateField(key, formData[key]);
        if (err) tempErrors[key] = err;
      }
    });
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!validateForm()) {
      showToast('Please correct the validation errors in the form.', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await registerForCourse(formData);
      
      // Successfully saved!
      showToast(response.message || 'Registration successfully completed!', 'success');
      
      // Reset form variables
      setFormData({
        name: '',
        email: '',
        phone: '',
        college: '',
        department: '',
        year: '',
        course: '',
        message: '',
      });
      setErrors({});
      setSubmitAttempted(false);
      setSelectedCourse(''); // reset state in app.jsx
    } catch (err) {
      console.error('Submit error:', err.message);
      showToast(err.message || 'Server connection failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-glow-purple">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Info Column (Left 4 cols) */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-white font-display">
              Admission <br />
              <span className="text-gradient">Portal</span>
            </h1>
            <p className="text-dark-300 text-sm leading-relaxed">
              Fill out this cohort registration request form to secure your training placement slot. A program advisor will contact you within 24 hours of form submission to finalize details.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-primary-400">Important Reminders</h3>
            <ul className="space-y-3.5 text-xs text-dark-400">
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" />
                <span>Ensure your email and phone number are active to receive the confirmation details.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" />
                <span>Duplicate registrations (same email for the exact same course) will be rejected by our API gateway.</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" />
                <span>EmailJS will automatically dispatch your full dashboard coordinates immediately upon database record creation.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Form Column (Right 8 cols) */}
        <div className="lg:col-span-8">
          <form 
            onSubmit={handleSubmit} 
            noValidate 
            className="p-8 md:p-10 rounded-3xl glass-panel shadow-2xl space-y-6 relative overflow-hidden"
          >
            {/* Loading Cover Spinner Overlay */}
            {loading && (
              <div className="absolute inset-0 bg-dark-950/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center">
                <div className="flex flex-col items-center p-6 rounded-2xl glass-panel max-w-xs text-center space-y-4">
                  <Loader2 className="w-12 h-12 text-primary-500 animate-spin" />
                  <p className="text-white font-bold text-sm tracking-wide">Writing records to database...</p>
                  <p className="text-dark-400 text-xs">EmailJS is preparing configuration dispatches. Please do not close this window.</p>
                </div>
              </div>
            )}

            <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/5 pb-4">Trainee Enrollment Form</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Enter your name" 
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm ${errors.name ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  />
                </div>
                {errors.name && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.name}</p>}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="name@college.edu" 
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm ${errors.email ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  />
                </div>
                {errors.email && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.email}</p>}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+1 (555) 000-0000" 
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm ${errors.phone ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  />
                </div>
                {errors.phone && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.phone}</p>}
              </div>

              {/* College Name */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">College Name</label>
                <div className="relative">
                  <School className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <input 
                    type="text" 
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="State University" 
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm ${errors.college ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  />
                </div>
                {errors.college && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.college}</p>}
              </div>

              {/* Department */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Department</label>
                <div className="relative">
                  <Award className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <input 
                    type="text" 
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Computer Science" 
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm ${errors.department ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  />
                </div>
                {errors.department && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.department}</p>}
              </div>

              {/* Year of Study */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Year of Study</label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm appearance-none focus:outline-none ${errors.year ? 'border-red-500/50 focus:border-red-500' : ''}`}
                  >
                    <option value="" disabled className="bg-dark-950 text-dark-400">Select Year</option>
                    {years.map((y) => (
                      <option key={y} value={y} className="bg-dark-950 text-white">{y}</option>
                    ))}
                  </select>
                </div>
                {errors.year && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.year}</p>}
              </div>

            </div>

            {/* Select Course Program (Full width) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Select Program Course</label>
              <div className="relative">
                <Award className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm appearance-none focus:outline-none ${errors.course ? 'border-red-500/50 focus:border-red-500' : ''}`}
                >
                  <option value="" disabled className="bg-dark-950 text-dark-400">Choose from catalog</option>
                  {courses.map((c) => (
                    <option key={c} value={c} className="bg-dark-950 text-white">{c}</option>
                  ))}
                </select>
              </div>
              {errors.course && <p className="text-red-400 text-xs font-medium flex items-center space-x-1"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.course}</p>}
            </div>

            {/* Additional Message */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Additional Message (Optional)</label>
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3.5 w-5 h-5 text-dark-500" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share any background details, career aspirations or learning expectations..."
                  rows={4}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl glass-input text-sm resize-none focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 flex items-center justify-center space-x-2 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base shadow-lg shadow-primary-600/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer"
            >
              <Send className="w-5 h-5" />
              <span>Submit Registration Request</span>
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Register;
