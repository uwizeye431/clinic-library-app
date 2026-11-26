package kigali.clinic.rw.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import kigali.clinic.rw.domain.Office;
import kigali.clinic.rw.service.OfficeService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping({"/api/office", "/api/offices"})
public class OfficeController {

    private final OfficeService offServe;

    public OfficeController(OfficeService offServe) {
        this.offServe = offServe;
    }

    @PostMapping("/save")
    public ResponseEntity<String> saveOffice(@RequestBody Office office) {
        String message = offServe.saveOffice(office);

        if ("Office is saved successfully".equals(message)) {
            return ResponseEntity.ok(message);
        }

        return ResponseEntity.status(HttpStatus.CONFLICT).body(message);
    }

 
    @GetMapping({"", "/all"})
    public ResponseEntity<List<Office>> getAllOffices() {
        return ResponseEntity.ok(offServe.getAllOffices());
    }

    @GetMapping("/free")
    public ResponseEntity<List<Office>> getFreeOffices() {
        return ResponseEntity.ok(offServe.getFreeOffices());
    }

    @GetMapping("/busiest")
    public ResponseEntity<?> getBusiestOffice() {
        return ResponseEntity.ok(offServe.getBusiestOffice());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOfficeById(@PathVariable UUID id) {
        return offServe.getOfficeById(id)
                .<ResponseEntity<?>>map(
                        office -> new ResponseEntity<>(office, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(
                        "Office not found", HttpStatus.NOT_FOUND));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateOffice(
            @PathVariable UUID id,
            @RequestBody Office office) {
        String message = offServe.updateOffice(id, office);

        if ("Office updated successfully".equals(message)) {
            return ResponseEntity.ok(message);
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(message);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteOffice(@PathVariable UUID id) {
        String message = offServe.deleteOffice(id);

        if ("Office deleted successfully".equals(message)) {
            return ResponseEntity.ok(message);
        }
        if ("Office not found".equals(message)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(message);
        }

        return ResponseEntity.status(HttpStatus.CONFLICT).body(message);
    }

    @DeleteMapping("/deleteByNumber/{officeNumber}")
    public ResponseEntity<String> deleteOfficeByNumber(
            @PathVariable int officeNumber) {
        String message = offServe.deleteOfficeByNumber(officeNumber);

        if ("Office deleted successfully".equals(message)) {
            return ResponseEntity.ok(message);
        }
        if ("Office not found".equals(message)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(message);
        }

        return ResponseEntity.status(HttpStatus.CONFLICT).body(message);
    }
}