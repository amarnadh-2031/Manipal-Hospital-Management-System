package com.hospital.repository;

import com.hospital.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientIdOrderByCreatedAtDesc(Long patientId);
    List<Appointment> findByDoctorIdAndStatusOrderByDateAsc(Long doctorId, Appointment.Status status);
    List<Appointment> findAllByOrderByCreatedAtDesc();
    long countByDate(String date);
    List<Appointment> findByStatusIn(List<Appointment.Status> statuses);
    List<Appointment> findByPatientEmail(String email);
}
