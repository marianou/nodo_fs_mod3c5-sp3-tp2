import {obtenerTodosLosSuperheroes, crearNuevoSuperheroe,actualizarSuperheroeId,
    eliminarSuperheroeId, eliminarSuperheroeNombre} 
from '../services/superheroesService.mjs';

import {renderizarSuperheroe, renderizarListaSuperheroes} from '../views/responseView.mjs';

//Obtener todos los Superhéroes
export async function obtenerTodosLosSuperheroesController(req,res) {
    try{
        const superheroes = await obtenerTodosLosSuperheroes();

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superhéroes', error: error.message});
    }
}

//Crear un nuevo Superhéroe
export async function crearNuevoSuperheroeController(req,res){
    try{
        const data = req.body;

        const superheroe = await crearNuevoSuperheroe(data);

        if(!superheroe) {
            res.status(404).send({mensaje : "Superhéroe no creado"});
        } 

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al crear el superhéroe', error: error.message});
    }
}

//Actualizar un Superheroe
export async function actualizarSuperheroeIdController(req,res){
    try{
        const datosActualizar = await actualizarSuperheroeId(req.params.id,req.body);

        if(!datosActualizar) return res.status(404).json({mensaje: "Superheroe con Id no encontrado para actualizar"});

        const superheroeFormateado = renderizarSuperheroe(datosActualizar);
        res.status(200).json(superheroeFormateado);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar el superhéroe', error: error.message});
    }
}

//Eiminar un superheroe por Id
export async function eliminarSuperheroeIdController(req,res){
    try{
        const shEliminar = await eliminarSuperheroeId(req.params.id);
        
        if(!shEliminar) return res.status(404).json({mensaje: "Superheroe con Id no encontrado para eliminar"});

        const superheroeFormateado = renderizarSuperheroe(shEliminar);
        res.status(200).json(superheroeFormateado);
        
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar el superhéroe', error: error.message});
    }
}

//Eliminar un superheroe por Nombre
export async function eliminarSuperheroeNombreController(req,res){

    try{
        console.log("req.params.nombre: ", req.params.nombre)
        const shEliminar = await eliminarSuperheroeNombre(req.params.nombre);
        
        if(!shEliminar) return res.status(404).json({mensaje: "Superheroe con Nombre no encontrado para eliminar"});

        const superheroeFormateado = renderizarSuperheroe(shEliminar);
        res.status(200).json(superheroeFormateado);

    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar el superhéroe', error: error.message});
    }
}




