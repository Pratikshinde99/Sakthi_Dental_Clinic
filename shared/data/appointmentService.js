/**
 * Shared Appointment Service
 * This module provides a unified data access layer for appointments
 * that can be used by both user and admin applications
 */

const fs = require('fs');
const path = require('path');

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const appointmentsFile = path.join(dataDir, 'appointments.json');

// Initialize appointments file if it doesn't exist
if (!fs.existsSync(appointmentsFile)) {
    fs.writeFileSync(appointmentsFile, JSON.stringify([], null, 2));
}

/**
 * Read all appointments from the data store
 * @returns {Array} Array of appointment objects
 */
function getAllAppointments() {
    try {
        const data = fs.readFileSync(appointmentsFile, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading appointments file:', error);
        return [];
    }
}

/**
 * Get appointment by ID
 * @param {string} id - Appointment ID
 * @returns {Object|null} Appointment object or null if not found
 */
function getAppointmentById(id) {
    const appointments = getAllAppointments();
    return appointments.find(appointment => appointment.id === id) || null;
}

/**
 * Create a new appointment
 * @param {Object} appointmentData - Appointment data
 * @returns {Object} Created appointment with ID
 */
function createAppointment(appointmentData) {
    try {
        const appointments = getAllAppointments();
        
        // Generate a unique ID
        const id = Date.now().toString();
        
        // Create new appointment with default fields
        const newAppointment = {
            id,
            name: appointmentData.name,
            email: appointmentData.email,
            phone: appointmentData.phone,
            date: appointmentData.date,
            time: appointmentData.time,
            treatment: appointmentData.treatment || appointmentData.service,
            message: appointmentData.message || '',
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Add to collection
        appointments.push(newAppointment);
        
        // Save to file
        fs.writeFileSync(appointmentsFile, JSON.stringify(appointments, null, 2));
        
        console.log(`✅ Created appointment: ${id} for ${appointmentData.name}`);
        return newAppointment;
    } catch (error) {
        console.error('❌ Error creating appointment:', error);
        throw new Error('Failed to create appointment');
    }
}

/**
 * Update an appointment
 * @param {string} id - Appointment ID
 * @param {Object} updateData - Data to update
 * @returns {Object|null} Updated appointment or null if not found
 */
function updateAppointment(id, updateData) {
    try {
        const appointments = getAllAppointments();
        const index = appointments.findIndex(appointment => appointment.id === id);
        
        if (index === -1) {
            return null;
        }
        
        // Update appointment
        appointments[index] = {
            ...appointments[index],
            ...updateData,
            updatedAt: new Date().toISOString()
        };
        
        // Save to file
        fs.writeFileSync(appointmentsFile, JSON.stringify(appointments, null, 2));
        
        return appointments[index];
    } catch (error) {
        console.error('Error updating appointment:', error);
        throw new Error('Failed to update appointment');
    }
}

/**
 * Delete an appointment
 * @param {string} id - Appointment ID
 * @returns {boolean} True if deleted, false if not found
 */
function deleteAppointment(id) {
    try {
        const appointments = getAllAppointments();
        const initialLength = appointments.length;
        
        const filteredAppointments = appointments.filter(appointment => appointment.id !== id);
        
        if (filteredAppointments.length === initialLength) {
            return false;
        }
        
        // Save to file
        fs.writeFileSync(appointmentsFile, JSON.stringify(filteredAppointments, null, 2));
        
        return true;
    } catch (error) {
        console.error('Error deleting appointment:', error);
        throw new Error('Failed to delete appointment');
    }
}

/**
 * Get appointments by status
 * @param {string} status - Appointment status
 * @returns {Array} Array of appointments with the specified status
 */
function getAppointmentsByStatus(status) {
    const appointments = getAllAppointments();
    return appointments.filter(appointment => appointment.status === status);
}

/**
 * Update appointment status
 * @param {string} id - Appointment ID
 * @param {string} status - New status (pending, confirmed, completed, cancelled)
 * @returns {Object|null} Updated appointment or null if not found
 */
function updateAppointmentStatus(id, status) {
    try {
        const appointments = getAllAppointments();
        const index = appointments.findIndex(apt => apt.id === id);
        
        if (index === -1) {
            return null;
        }
        
        // Update status and timestamp
        appointments[index].status = status;
        appointments[index].updatedAt = new Date().toISOString();
        
        // Save to file
        fs.writeFileSync(appointmentsFile, JSON.stringify(appointments, null, 2));
        
        console.log(`✅ Updated appointment ${id} status to ${status}`);
        return appointments[index];
    } catch (error) {
        console.error('❌ Error updating appointment status:', error);
        throw new Error('Failed to update appointment status');
    }
}

module.exports = {
    getAllAppointments,
    getAppointmentById,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentsByStatus,
    updateAppointmentStatus
};