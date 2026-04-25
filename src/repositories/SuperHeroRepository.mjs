import SuperHero from '../models/SuperHero.mjs';
import IRepository  from './IRepository.mjs';

class SuperHeroRepository extends IRepository{
 
    async obtenerTodos(){
        return await SuperHero.find({});
    }

    async crearSuperheroe(data){
        return await SuperHero.create(data);
    }

    async actualizarSuperheroe(id,data){
       return await SuperHero.findByIdAndUpdate(id,data, { new: true});
    }

    async eliminarSuperheroe(id){
        return await SuperHero.findByIdAndDelete(id);
    }

    async eliminarSuperheroeNombre(nombre){ 
        return await SuperHero.findOneAndDelete({nombreSuperheroe: nombre});
    }

}

export default new SuperHeroRepository();