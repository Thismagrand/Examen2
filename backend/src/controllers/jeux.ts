import type { Request, Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/verifierAuth.ts';
import { bd } from '../database/bd.ts';
import { jeux } from '../database/schema.ts';
import { eq, gte, and, desc, sql } from 'drizzle-orm';

export const rechercherJeux = async (req: Request, res: Response, next: NextFunction) => {

  // SELECT * FROM jeux WHERE nom = req.query.nom AND quantite >= 1 LIMIT 1
  const [jeuTrouve] = await bd
    .select()
    .from(jeux)
    .where(
      and(
        eq(jeux.nom, String(req.query.nom)),
        gte(jeux.quantite, 1)
      )
    )
    .limit(1);

  if (!jeuTrouve) {
    // Ce jeu n'est pas en stock (quantité = 0)
    return res.status(200).json({ nom: req.query.nom, quantite: 0 });
  }
  else {
    return res.status(200).json(jeuTrouve);
  }
};

export const vendreJeux = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { nom, quantite } = req.body

    // Insère le jeux dans la BD.
    await bd.insert(jeux).values({
      nom,
      quantite: Number(quantite),
    }).onDuplicateKeyUpdate({
      // Si le jeu existe déjà dans la BD, on mets à jour sa quantité.
      set: {
        quantite: sql`${jeux.quantite} + ${Number(quantite)}`,
      },
    })

    return res.status(201).json({
      message: `Nous avons ajouté ${quantite} copie(s) au jeu ${nom} !`,
    })
  }
  catch (erreur) {
    return res.status(400).json({ erreur });
  }
};