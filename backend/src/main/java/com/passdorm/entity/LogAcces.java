package com.passdorm.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LogAcces {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String rfidUid;

    // Etudiante, Travailleur, Manuelle (Agent)
    private String typeUtilisateur;

    // ENTREE, REFUS
    private String resultat;

    // Hors Horaire, Blocage, Non Payé, Vacances
    private String motifRefus;

    private LocalDateTime timestamp;
}
