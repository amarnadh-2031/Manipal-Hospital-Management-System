package com.hospital.repository;

import com.hospital.model.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    List<MedicalRecord> findByDoctorIdOrderByCreatedAtDesc(Long doctorId);
    List<MedicalRecord> findByPatientIdOrderByCreatedAtDesc(Long patientId);
}
