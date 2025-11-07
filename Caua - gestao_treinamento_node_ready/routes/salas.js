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

// CRUD salas
router.get('/', auth, async (req,res)=>{
  try{
    const [rows] = await db.query('SELECT * FROM salas ORDER BY nome');
    res.json(rows);
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.post('/', auth, async (req,res)=>{
  try{
    const {nome,local,capacidade,descricao} = req.body;
    const [result] = await db.query('INSERT INTO salas (nome,local,capacidade,descricao) VALUES (?,?,?,?)',[nome,local,capacidade,descricao]);
    res.json({id: result.insertId});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.put('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    const {nome,local,capacidade,descricao} = req.body;
    await db.query('UPDATE salas SET nome=?,local=?,capacidade=?,descricao=? WHERE id=?',[nome,local,capacidade,descricao,id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.delete('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    await db.query('DELETE FROM salas WHERE id=?',[id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

module.exports = router;
