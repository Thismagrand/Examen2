import express from 'express';


import { sanitizeZod } from '../middleware/sanitizeZod.ts';
import { z } from 'zod';
import { vendreJeux, rechercherJeux } from '../controllers/jeux.ts';

// --- 1. LES RÉGLES DE VALIDATION DES ROUTES (SÉCURITÉ) ---
// RÈGLE IMPORTANTE EN SÉCURITÉ - NEVER TRUST USER INPUT

const jeuxSchema = z.object({
  nom: z.string().trim().min(1, "Le nom est obligatoire").max(100),
  quantite: z.coerce.number().min(0, "La quantité doit être positif").max(1000, "Le quantité ne peut pas dépasser 1000"),
}).strict();


const rechercherSchema = z.object({
  nom: z.string().max(100).default(''),
}).strict();

// --- 2. LES ROUTES ---
const router = express.Router();

// GET /api/jeux -> Rechercher un jeux
router.get('/', sanitizeZod({ query: rechercherSchema }), rechercherJeux);

// POST /api/jeux -> Créer un jeux
router.post('/', sanitizeZod({ body: jeuxSchema }), vendreJeux);


export default router;
