const express = require('express');
const router = express.Router();
const db = require('../models/db');

const auth = (req,res,next)=>{
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'Sem token'});
  try{
    req.user = require('jsonwebtoken').verify(h.split(' ')[1], process.env.JWT_SECRET || 'trocasenha_secreta');
    next();
  }catch(e){ return res.status(401).json({error:'Token inválido'}); }
};

// List all reservas (with joins)
router.get('/', auth, async (req,res)=>{
  try{
    const [rows] = await db.query(
      `SELECT r.*, s.nome as sala_nome, u.nome as usuario_nome
       FROM reservas r
       JOIN salas s ON s.id = r.sala_id
       JOIN usuarios u ON u.id = r.usuario_id
       ORDER BY r.data_inicio DESC`
    );
    res.json(rows);
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// Create reserva — checks overlap
router.post('/', auth, async (req,res)=>{
  try{
    const {sala_id, data_inicio, data_fim, titulo, descricao} = req.body;
    // basic overlap check: any existing reserva where (start < new_end) AND (end > new_start)
    const [conflict] = await db.query(
      `SELECT COUNT(*) AS c FROM reservas WHERE sala_id = ? AND (data_inicio < ? AND data_fim > ?)`,
      [sala_id, data_fim, data_inicio]
    );
    if(conflict[0].c > 0) return res.status(400).json({error:'Conflito de horário para essa sala'});
    const [result] = await db.query(
      `INSERT INTO reservas (sala_id,usuario_id,data_inicio,data_fim,titulo,descricao) VALUES (?,?,?,?,?,?)`,
      [sala_id, req.user.id, data_inicio, data_fim, titulo, descricao]
    );
    res.json({id: result.insertId});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// Edit reserva
router.put('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    const {sala_id, data_inicio, data_fim, titulo, descricao} = req.body;
    // check overlap excluding current id
    const [conflict] = await db.query(
      `SELECT COUNT(*) AS c FROM reservas WHERE sala_id = ? AND id <> ? AND (data_inicio < ? AND data_fim > ?)`,
      [sala_id, id, data_fim, data_inicio]
    );
    if(conflict[0].c > 0) return res.status(400).json({error:'Conflito de horário para essa sala'});
    await db.query('UPDATE reservas SET sala_id=?,data_inicio=?,data_fim=?,titulo=?,descricao=? WHERE id=?',
                  [sala_id, data_inicio, data_fim, titulo, descricao, id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// Delete
router.delete('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    await db.query('DELETE FROM reservas WHERE id=?',[id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

module.exports = router;
