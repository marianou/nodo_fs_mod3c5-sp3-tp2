export function renderizarSuperheroe(superheroe){
    return {
        nombreSuperheroe: superheroe.nombreSuperheroe,
        nombreReal: superheroe.nombreReal,
        edad: superheroe.edad,
        planetaOrigen: superheroe.planetaOrigen,
        debilidad: superheroe.debilidad,
        poderes: superheroe.poderes,
        aliados: superheroe.aliados,
        enemigos: superheroe.enemigos
    };
}

export function renderizarListaSuperheroes(superheroes){
    return superheroes.map(superheroe => renderizarSuperheroe(superheroe));
}