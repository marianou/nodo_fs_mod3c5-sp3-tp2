import express from 'express';

import {
    crearNuevoSuperheroeController,
    obtenerTodosLosSuperheroesController,actualizarSuperheroeIdController, 
    eliminarSuperheroeIdController, eliminarSuperheroeNombreController
    
} from '../controllers/superheroesController.mjs';
import {validarSh} from '../validators/nuevoSuperHeroe.mjs';

const router = express.Router();

router.get('/todos', obtenerTodosLosSuperheroesController);
router.put('/actualizar-superheroe/:id',actualizarSuperheroeIdController);
router.post('/nuevo-superheroe',validarSh.validarNuevo,crearNuevoSuperheroeController);
router.delete('/eliminar-superheroe/:id', eliminarSuperheroeIdController);
router.delete('/eliminar-superheroe/nombre/:nombre', eliminarSuperheroeNombreController);


export default router;