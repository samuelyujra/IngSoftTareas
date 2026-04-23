
class Perro {
    constructor(nombre, raza, edad){
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
    }

    ladrar(){
        console.log(`${this.nombre} dice: ¡Guau!`);
    }

    presentarse(){
        console.log(`Hola, soy ${this.nombre}, un ${this.raza} de ${this.edad} años.`);
    }

    cumplirAnios(){
        this.edad += 1;
        console.log(`${this.nombre} ahora tiene ${this.edad} años.`);
    }
}

// Clase hija 1
class PerroDeCarrera extends Perro {
    constructor(nombre, raza, edad, velocidad){
        super(nombre, raza, edad);
        this.velocidad = velocidad;
    }

    // Polimorfismo
    ladrar(){
        console.log(`${this.nombre} dice: a Correr guau!`);
    }

    correr(){
        console.log(`${this.nombre} corre a una velocidad de ${this.velocidad} km/h`);
    }
}

// Clase hija 2
class PerroRescate extends Perro {
    constructor(nombre, raza, edad, zona){
        super(nombre, raza, edad);
        this.zona = zona;
    }

    // Polimorfismo
    ladrar(){
        console.log(`${this.nombre} dice: Guau lo encontre!`);
    }

    buscar(){
        console.log(`${this.nombre} está buscando personas en ${this.zona}`);
    }
}

const perro1 = new Perro("Boby", "Labrador", 3);
const perro2 = new PerroDeCarrera("Flash", "Galgo", 2, 60);
const perro3 = new PerroRescate("Rocky", "San Bernardo", 5, "montañas");

perro1.presentarse();
perro1.ladrar();

perro2.presentarse();
perro2.ladrar(); // Polimorfismo
perro2.correr();

perro3.presentarse();
perro3.ladrar(); // Polimorfismo
perro3.buscar();