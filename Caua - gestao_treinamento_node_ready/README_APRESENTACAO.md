README de Apresentação (respostas prontas)
==========================================

Projeto: Gestão de Treinamento - Agendamento de Salas
Technologies: Node.js, Express, MySQL, JWT, Bootstrap

1) Sistema publicado na Web
- Podemos publicar o backend em Render e o front na Hostinger (ou ambos em Render).
- URL exemplo do front: https://seu-front.hosting.com/
- URL do backend: https://seu-backend.onrender.com/

2) Cadastro 1 (Usuários)
- Endpoints: /api/usuarios/register, /api/usuarios/login, /api/usuarios
- Explicação curta: usamos bcrypt para hash da senha; JWT para autenticação; rotas protegidas por middleware que verifica token.

3) Perguntas sobre cadastro 1 (exemplos)
- Como protejo as rotas? -> Middleware auth valida header Authorization Bearer.
- Onde as senhas são guardadas? -> no campo senha_hash (bcrypt).

4) Cadastro 2 (Salas)
- Campos: nome, local, capacidade, descricao.
- Implementação: CRUD completo em /api/salas.

5) Cadastro 3 (Reservas)
- Campos: sala_id, usuario_id, data_inicio, data_fim, titulo, descricao.
- Verificação de conflito: consulta que checa overlap (data_inicio < new_end AND data_fim > new_start).

6) Login
- Front tem formulário de login e cadastro, e salva token no localStorage.
- Botão cadastrar presente no front.

7) Entrega e diferencial
- Entrega dentro do prazo; diferencial: verificação de conflitos, front simples e responsivo com Bootstrap, possibilidades de gráficos (Chart.js) e export CSV.

