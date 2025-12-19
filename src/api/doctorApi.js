/**
 * Doctor API
 * Handles all doctor-specific API calls (appointments, patients, etc.)
 */

import apiClient from "./apiClient";

// Appointments
export const getAppointments = () => apiClient.get("/doctor/appointments");
export const getAppointmentById = (id) => apiClient.get(`/doctor/appointments/${id}`);
export const createAppointment = (data) => apiClient.post("/doctor/appointments", data);
export const updateAppointment = (id, data) => apiClient.put(`/doctor/appointments/${id}`, data);
export const deleteAppointment = (id) => apiClient.delete(`/doctor/appointments/${id}`);

// Patients
export const getPatients = () => apiClient.get("/doctor/patients");
export const getPatientById = (id) => apiClient.get(`/doctor/patients/${id}`);
export const createPatient = (data) => apiClient.post("/doctor/patients", data);
export const updatePatient = (id, data) => apiClient.put(`/doctor/patients/${id}`, data);

// Prescriptions
export const getPrescriptions = () => apiClient.get("/doctor/prescriptions");
export const createPrescription = (data) => apiClient.post("/doctor/prescriptions", data);

// Payments
export const getPayments = () => apiClient.get("/doctor/payments");

