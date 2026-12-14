import { Router } from 'express';
import jeuxRoutes from './jeux.ts';

const router = Router();

// --- DÉBUT DÉFINITIONS DES ROUTES  ---

router.use('/jeux', jeuxRoutes);

// --- FIN DES DÉFINITIONS DES ROUTES ---

export default router;