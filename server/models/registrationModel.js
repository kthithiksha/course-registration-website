const mongoose = require('mongoose');

const allowedCourses = [
  'Full Stack Development',
  'React Development',
  'Node.js Backend Development',
  'Python Programming',
  'UI/UX Design',
  'Artificial Intelligence'
];

const registrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email Address is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone Number is required'],
      trim: true,
    },
    college: {
      type: String,
      required: [true, 'College Name is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    year: {
      type: String,
      required: [true, 'Year of Study is required'],
      trim: true,
    },
    course: {
      type: String,
      required: [true, 'Course selection is required'],
      enum: {
        values: allowedCourses,
        message: 'Please select a valid course from the list',
      },
    },
    message: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true, // Automatically includes createdAt and updatedAt
  }
);

// Compound index on email and course to facilitate rapid check for duplicate registrations
registrationSchema.index({ email: 1, course: 1 }, { unique: false });

module.exports = mongoose.model('Registration', registrationSchema);
