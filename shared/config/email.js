const nodemailer = require('nodemailer');

// Create reusable transporter
const createTransporter = () => {
    return nodemailer.createTransporter({
        host: process.env.EMAIL_HOST || 'smtp.gmail.com',
        port: process.env.EMAIL_PORT || 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

// Send contact form email
const sendContactEmail = async (contactData) => {
    const transporter = createTransporter();

    const mailOptions = {
        from: `"Sakthi Dental Clinic" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || 'info@sakthidentalclinic.in',
        subject: '🦷 New Contact Form Submission - Sakthi Dental Clinic',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #9333ea;">New Contact Form Submission</h2>
                <p>You have received a new message from your website contact form:</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Name:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${contactData.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Email:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${contactData.email}</td>
                    </tr>
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Phone:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${contactData.phone}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Message:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${contactData.message}</td>
                    </tr>
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Date:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${new Date().toLocaleString()}</td>
                    </tr>
                </table>
                
                <p style="color: #666; font-size: 12px;">
                    This email was sent from your website contact form at sakthidentalclinic.in
                </p>
            </div>
        `
    };

    return await transporter.sendMail(mailOptions);
};

// Send appointment confirmation email
const sendAppointmentEmail = async (appointmentData) => {
    const transporter = createTransporter();

    const mailOptions = {
        from: `"Sakthi Dental Clinic" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO || 'info@sakthidentalclinic.in',
        subject: '📅 New Appointment Request - Sakthi Dental Clinic',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #9333ea;">New Appointment Request</h2>
                <p>A new appointment has been requested through your website:</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Name:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Email:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.email || 'Not provided'}</td>
                    </tr>
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Phone:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.phone}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Date:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${new Date(appointmentData.date).toLocaleDateString()}</td>
                    </tr>
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Time:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.time}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Treatment:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.treatment || 'General Consultation'}</td>
                    </tr>
                    ${appointmentData.message ? `
                    <tr style="background-color: #f3f4f6;">
                        <td style="padding: 10px; border: 1px solid #ddd;"><strong>Message:</strong></td>
                        <td style="padding: 10px; border: 1px solid #ddd;">${appointmentData.message}</td>
                    </tr>
                    ` : ''}
                </table>
                
                <p style="color: #666; font-size: 12px;">
                    This email was sent from your website appointment form at sakthidentalclinic.in
                </p>
            </div>
        `
    };

    return await transporter.sendMail(mailOptions);
};

module.exports = {
    sendContactEmail,
    sendAppointmentEmail
};
