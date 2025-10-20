import productoRoutes from "./productos.routes.js";
import { Router } from "express";
import usuarioRoutes from "./usuarios.routes.js";
import pagosRouter from "./pagos.routes.js"

const router = Router();

router.use('/productos', productoRoutes)
router.use('/usuarios', usuarioRoutes)
router.use('/pagos', pagosRouter)
export default router;
