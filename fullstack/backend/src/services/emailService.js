const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send email
const sendEmail = async (to, subject, text) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

// Send complaint submitted email
const sendComplaintSubmittedEmail = async (userEmail, complaintId) => {
  const subject = 'Complaint Submitted Successfully';
  const text = `Your complaint ${complaintId} has been submitted successfully. We will review it and update you on its status.`;
  
  await sendEmail(userEmail, subject, text);
};

// Send status update email
const sendStatusUpdateEmail = async (userEmail, complaintId, status, comment) => {
  const subject = `Complaint ${complaintId} Status Updated`;
  const text = `The status of your complaint ${complaintId} has been updated to ${status}. ${comment ? `\n\nComment: ${comment}` : ''}`;
  
  await sendEmail(userEmail, subject, text);
};

module.exports = {
  sendComplaintSubmittedEmail,
  sendStatusUpdateEmail
};