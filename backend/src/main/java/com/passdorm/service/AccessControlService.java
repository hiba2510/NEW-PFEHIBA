package com.passdorm.service;

import com.passdorm.dto.AccessRequest;
import com.passdorm.dto.AccessResponse;
import com.passdorm.entity.Etudiante;
import com.passdorm.entity.LogAcces;
import com.passdorm.entity.Travailleur;
import com.passdorm.repository.EtudianteRepository;
import com.passdorm.repository.LogAccesRepository;
import com.passdorm.repository.TravailleurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Optional;

@Service
public class AccessControlService {

    @Autowired
    private EtudianteRepository etudianteRepository;

    @Autowired
    private TravailleurRepository travailleurRepository;

    @Autowired
    private LogAccesRepository logAccesRepository;

    // Horaires d'accès normaux
    private static final LocalTime START_TIME = LocalTime.of(6, 0);
    private static final LocalTime END_TIME = LocalTime.of(20, 0);

    public AccessResponse handleRfidScan(AccessRequest request) {
        String rfid = request.getRfidUid();

        // 1. Check Etudiante
        Optional<Etudiante> etudiantOpt = etudianteRepository.findByRfidUid(rfid);
        if (etudiantOpt.isPresent()) {
            Etudiante e = etudiantOpt.get();
            return processEtudianteAccess(e);
        }

        // 2. Check Travailleur
        Optional<Travailleur> travailleurOpt = travailleurRepository.findByRfidUid(rfid);
        if (travailleurOpt.isPresent()) {
            Travailleur t = travailleurOpt.get();
            saveLog(rfid, "Travailleur", "ENTREE", null);
            return new AccessResponse(true, "Accès autorisé", t.getPrenom() + " " + t.getNom(), "Travailleur");
        }

        saveLog(rfid, "Inconnu", "REFUS", "Badge non reconnu");
        return new AccessResponse(false, "Badge non reconnu", "Inconnu", "Inconnu");
    }

    private AccessResponse processEtudianteAccess(Etudiante e) {
        if (!e.isActive()) {
            saveLog(e.getRfidUid(), "Etudiante", "REFUS", "Compte bloqué");
            return new AccessResponse(false, "L'étudiante est bloquée par l'administration.",
                    e.getPrenom() + " " + e.getNom(), "Etudiante");
        }

        if (!e.isPaiementValide()) {
            saveLog(e.getRfidUid(), "Etudiante", "REFUS", "Paiement non valide");
            return new AccessResponse(false, "Montant foyer non payé.", e.getPrenom() + " " + e.getNom(), "Etudiante");
        }

        LocalTime nowTime = LocalTime.now();
        if (nowTime.isBefore(START_TIME) || nowTime.isAfter(END_TIME)) {
            // Dans une vraie application, on vérifierait aussi la table Période (Ramadan,
            // Vacances)
            saveLog(e.getRfidUid(), "Etudiante", "REFUS", "Hors horaires (6h-20h)");
            return new AccessResponse(false, "Accès hors horaires normaux.", e.getPrenom() + " " + e.getNom(),
                    "Etudiante");
        }

        // Succès
        saveLog(e.getRfidUid(), "Etudiante", "ENTREE", null);
        return new AccessResponse(true, "Accès Autorisé", e.getPrenom() + " " + e.getNom(), "Etudiante");
    }

    private void saveLog(String rfid, String type, String resultat, String motif) {
        LogAcces log = new LogAcces();
        log.setRfidUid(rfid);
        log.setTypeUtilisateur(type);
        log.setResultat(resultat);
        log.setMotifRefus(motif);
        log.setTimestamp(LocalDateTime.now());
        logAccesRepository.save(log);
    }
}
