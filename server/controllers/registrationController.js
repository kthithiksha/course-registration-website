const Registration = require('../models/registrationModel');

// Validation patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9\s\-()]{10,20}$/; // Standard global phone validation

/**
 * Handle new course registration submissions
 * POST /api/register
 */
const registerCourse = async (req, res) => {
  try {
    const { name, email, phone, college, department, year, course, message } = req.body;

    // 1. Basic empty fields validation
    if (!name || !email || !phone || !college || !department || !year || !course) {
      return res.status(400).json({
        success: false,
        message: 'All fields except additional message are required.',
      });
    }

    // 2. Email syntax validation
    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    // 3. Phone number validation
    if (!PHONE_REGEX.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid phone number (at least 10 digits).',
      });
    }

    // 4. Duplicate submission check (same email, same course)
    const existingRegistration = await Registration.findOne({
      email: email.toLowerCase(),
      course: course,
    });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: `You have already registered for ${course}. Duplicate registrations are not allowed.`,
      });
    }

    // 5. Save registration record to MongoDB database
    const newRegistration = new Registration({
      name,
      email: email.toLowerCase(),
      phone,
      college,
      department,
      year,
      course,
      message: message || '',
    });

    const savedRecord = await newRegistration.save();

    // 6. Forward payload to EmailJS via REST API asynchronously
    // Retrieve credentials from environment variables
    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY; // EmailJS User ID
    const privateKey = process.env.EMAILJS_PRIVATE_KEY; // EmailJS Access Token

    let emailSent = false;
    let emailError = null;

    if (serviceId && templateId && publicKey && privateKey) {
      try {
        // Send registration alert to the administrator's email, and confirm details to user.
        // We compile all fields into standard template parameters.
        const emailjsPayload = {
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          accessToken: privateKey,
          template_params: {
            name: name,
            email: email,
            phone: phone,
            college: college,
            department: department,
            year: year,
            course: course,
            message: message || 'N/A',
            subject: `New Registration: ${course} - ${name}`,
            system_time: new Date().toLocaleString(),
          },
        };

        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(emailjsPayload),
        });

        if (response.ok) {
          console.log(`✉️ EmailJS successfully dispatched email for ${email}`);
          emailSent = true;
        } else {
          const errText = await response.text();
          console.error(`❌ EmailJS API returned error: ${response.status} - ${errText}`);
          emailError = `Status ${response.status}: ${errText}`;
        }
      } catch (err) {
        console.error(`❌ Failed to send email via EmailJS: ${err.message}`);
        emailError = err.message;
      }
    } else {
      console.warn('⚠️ EmailJS environment variables are missing. Skipping email dispatch.');
      emailError = 'Missing EmailJS credentials in backend environment config (.env)';
    }

    // 7. Send successful response
    return res.status(201).json({
      success: true,
      message: 'Registration successfully submitted and database record saved!',
      data: savedRecord,
      emailStatus: {
        sent: emailSent,
        error: emailError,
      },
    });
  } catch (error) {
    console.error(`❌ Error in course registration: ${error.message}`);
    return res.status(500).json({
      success: false,
      message: 'An unexpected internal server error occurred while processing your registration.',
      error: error.message,
    });
  }
};

module.exports = {
  registerCourse,
};
