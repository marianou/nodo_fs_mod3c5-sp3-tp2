import SuperHeroRepository from "../repositories/SuperHeroRepository.mjs";

export async function obtenerTodosLosSuperheroes(){
    return await SuperHeroRepository.obtenerTodos();
}

export async function crearNuevoSuperheroe(data){
    return await SuperHeroRepository.crearSuperheroe(data);
}

export async function actualizarSuperheroeId(id,data){
    return await SuperHeroRepository.actualizarSuperheroe(id,data);
}

export async function eliminarSuperheroeId(id){
    return await SuperHeroRepository.eliminarSuperheroe(id);
}

export async function eliminarSuperheroeNombre(nombre){
    return await SuperHeroRepository.eliminarSuperheroeNombre(nombre);
}

