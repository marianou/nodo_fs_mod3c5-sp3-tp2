class IRepository {
   
    obtenerTodos(){
        throw new Error("Método 'obtenerTodos()' no implementado");   
    }

    crearSuperheroe(){
        throw new Error("Método 'crearSuperheroe()' no implementado");
    }

    actualizarSuperheroe(id,data){
        throw new Error("Método 'actualizarSuperheroe()' no implementado");
    }

    eliminarSuperheroe(id){
        throw new Error("Método 'eliminarSuperheroe()' no implementado");
    }

    eliminarSuperheroeNombre(data){
        throw new Error("Método 'eliminarSuperheroeNombre()' no implementado");
    }

}

export default IRepository;