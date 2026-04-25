import mongoose from 'mongoose';

export async function connectDB(){
    try{
            await mongoose.connect('mongodb+srv://grupo-30:grupo-30@cluster0.blryo.mongodb.net/NodeMod3Cohorte5/Grupo-30');
            console.log('Conexión exitosa a MongoDB');
    } catch (error) {
        console.error('Error al conectar MongoDB:', error);
        process.exit(1);
    }
}