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
public class Visiteur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;
    private String prenom;
    private String motif;

    // Le visiteur est lié à une étudiante visitée
    @ManyToOne
    @JoinColumn(name = "etudiante_id")
    private Etudiante etudianteVisitee;

    private LocalDateTime heureEntree;
    private LocalDateTime heureSortie;
}
