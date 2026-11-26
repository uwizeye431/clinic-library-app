package kigali.clinic.rw.repository;

import java.sql.Date;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import kigali.clinic.rw.domain.Appointment;
import kigali.clinic.rw.domain.AppointmentStatus;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, UUID> {

    Optional<Appointment> findByPatientIdAndDoctorIdAndAppointmentDate(UUID patientId, UUID doctorId, Date appointmentDate);

    List<Appointment> findByPatientId(UUID patientId);

    List<Appointment> findByStatusOrderByAppointmentDateAsc(AppointmentStatus status);

    List<Appointment> findByAppointmentDateBetweenOrderByAppointmentDateAsc(Date start, Date end);

    boolean existsByDoctorIdAndAppointmentDateAndStatusNot(UUID doctorId, Date appointmentDate, AppointmentStatus status);

    List<Appointment> findByDoctorIdAndAppointmentDateAndStatusNot(UUID doctorId, Date appointmentDate, AppointmentStatus status);

    List<Appointment> findByPatientIdAndAppointmentDateGreaterThanEqualAndStatusInOrderByAppointmentDateAsc(UUID patientId, Date appointmentDate, List<AppointmentStatus> statuses);

    long countByAppointmentDate(Date appointmentDate);

    long countByStatus(AppointmentStatus status);

    @Query("SELECT a.status, COUNT(a) FROM Appointment a GROUP BY a.status")
    List<Object[]> countAppointmentsByStatus();

    @Modifying
    @Query("UPDATE Appointment a SET a.status = kigali.clinic.rw.domain.AppointmentStatus.CANCELLED "
            + "WHERE a.doctor.id = :doctorId AND a.appointmentDate = :date "
            + "AND a.status NOT IN (kigali.clinic.rw.domain.AppointmentStatus.COMPLETED, kigali.clinic.rw.domain.AppointmentStatus.CANCELLED)")
    int cancelDoctorAppointmentsOnDate(@Param("doctorId") UUID doctorId, @Param("date") Date date);
}
