import {body} from 'express-validator';
import { validaSuper } from '../middleware/validarSuperHeroe.mjs';


const validarNuevo = [
    body('nombreSuperHeroe')
        .exists()
        .withMessage('El nombreSuperheroe debe ser cargado')
        .trim()
        .not()
        .isEmpty()
        .withMessage('El nombreSuperheroe no puede estar vacío')
        .isLength({min:3})
        .withMessage('El nombreSuperheroe debe tener una longitud mínima de 3 caractéres')
        .isLength({max:60})
        .withMessage('El nombreSuperheroe debe tener una longitud máxima de 60 caractéres'),
    body('nombreReal')
        .exists()
        .withMessage('El nombreReal debe ser cargado')
        .trim()
        .not()
        .isEmpty()
        .withMessage('El nombreReal no puede estar vacío')
        .isLength({min:3})
        .withMessage('El nombreReal debe tener una longitud mínima de 3 caractéres')
        .isLength({max:60})
        .withMessage('El nombreReal debe tener una longitud máxima de 60 caractéres'),
    body('edad')
        .exists()
        .withMessage('La edad debe ser cargada')
        .not()
        .isString()
        .withMessage('La edad debe ser un numero, no un String')
        .isInt({min:0})
        .withMessage('La edad debe ser un numero mayor a cero')
        .trim(),
    body('poderes.*')
        .isString()
        .withMessage('Los elementos del array deben ser cadenas de tipo String')
        .isLength({min:3})
        .withMessage('Cada elemento del array debe tener una longitud mínima de 3 caractéres')
        .isLength({max:60})
        .withMessage('Cada elemento del array debe tener una longitud maxima de 60 caractéres') 
        .not()
        .isEmpty()
        .withMessage('El array de poderes no puede estar vacío')
        .trim(),
    
        (req,res,next) => {
            validaSuper.validateResult(req,res,next);
        }

];

export const validarSh = { 
    validarNuevo,
}