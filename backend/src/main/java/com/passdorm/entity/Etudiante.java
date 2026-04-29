package com.passdorm.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Etudiante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;
    private String prenom;

    @Column(unique = true)
    private String cin;

    private String tel;
    private String adresse;

    // Infos académiques
    private String faculte;
    private String anneeBac;
    private String anneeEtude;

    // Contrôle d'accès
    @Column(unique = true)
    private String rfidUid;

    private boolean active = true;
    private boolean paiementValide = false;

    // Relation avec la chambre
    @ManyToOne
    @JoinColumn(name = "chambre_id")
    private Chambre chambre;
}
