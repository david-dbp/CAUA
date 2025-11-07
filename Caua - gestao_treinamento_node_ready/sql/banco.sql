CREATE DATABASE IF NOT EXISTS gestao_treinamento CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE gestao_treinamento;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS salas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  local VARCHAR(150),
  capacidade INT DEFAULT 0,
  descricao TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sala_id INT NOT NULL,
  usuario_id INT NOT NULL,
  data_inicio DATETIME NOT NULL,
  data_fim DATETIME NOT NULL,
  titulo VARCHAR(255),
  descricao TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sala_id) REFERENCES salas(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- dados exemplo
INSERT INTO usuarios (nome,email,senha_hash) VALUES
('Professor Hiran','prof@unifametro.com','$2b$10$CwTycUXWue0Thq9StjUM0uJ8z1Gq3Qf3Y8bWv1k6Zz0Yl4E/0YbK');

INSERT INTO salas (nome,local,capacidade,descricao) VALUES
('Sala A','Prédio 1 - Térreo',30,'Sala com projetor'),
('Sala B','Prédio 2 - 1º andar',20,'Sala de reunião');

INSERT INTO reservas (sala_id,usuario_id,data_inicio,data_fim,titulo,descricao) VALUES
(1,1,'2025-10-10 09:00:00','2025-10-10 11:00:00','Treinamento inicial','Sessão introdutória');
