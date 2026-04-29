INSERT IGNORE INTO utilisateur (id, email, password, nom, prenom, role) 
VALUES (1, 'nom@foyer-jazzar.tn', '$2a$10$xyz', 'Admin', 'Jazzar', 'ADMIN');
-- Note: Le mot de passe sera encodé par BCrypt. Pour simplifier, nous l'insèrerons via une classe DataInitializer au démarrage de l'app si besoin.
