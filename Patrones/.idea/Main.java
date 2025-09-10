// ===== Paso 1: Definir la interfaz (Producto) =====
interface VehicleFactory {
    void sendCreated(String created);
}

// ===== Paso 2: Implementar clases concretas (Productos concretos) =====
class Monocycle implements VehicleFactory {
    @Override
    public void sendCreated(String created) {
        System.out.println("Created monocycle: " + created);
    }
}

class Motorcycle implements VehicleFactory {
    @Override
    public void sendCreated(String created) {
        System.out.println("Created motorcycle: " + created);
    }
}

class Car implements VehicleFactory {
    @Override
    public void sendCreated(String created) {
        System.out.println("Created car: " + created);
    }
}

class Trailer implements VehicleFactory {
    @Override
    public void sendCreated(String created) {
        System.out.println("Created trailer: " + created);
    }
}

// con el mismo codigo del ejercicio lo modifique y cree uno por uno el created 
abstract class VehicleFactoryCreator {
    public abstract VehicleFactory createVehicleFactory();
}

// en esta linea implemente el creador 
class MonocycleCreated extends VehicleFactoryCreator {
    @Override
    public VehicleFactory createVehicleFactory() {
        return new Monocycle();
    }
}

class MotorcycleCreated extends VehicleFactoryCreator {
    @Override
    public VehicleFactory createVehicleFactory() {
        return new Motorcycle();
    }
}

class CarCreated extends VehicleFactoryCreator {
    @Override
    public VehicleFactory createVehicleFactory() {
        return new Car();
    }
}

class TrailerCreated extends VehicleFactoryCreator {
    @Override
    public VehicleFactory createVehicleFactory() {
        return new Trailer();
    }
}


public class Main {
    public static void main(String[] args) {
        
        VehicleFactoryCreator creator1 = new MonocycleCreated();
        VehicleFactoryCreator creator2 = new MotorcycleCreated();
        VehicleFactoryCreator creator3 = new CarCreated();
        VehicleFactoryCreator creator4 = new TrailerCreated();

        VehicleFactory vehicle1 = creator1.createVehicleFactory();
        VehicleFactory vehicle2 = creator2.createVehicleFactory();
        VehicleFactory vehicle3 = creator3.createVehicleFactory();
        VehicleFactory vehicle4 = creator4.createVehicleFactory();

        vehicle1.sendCreated("Monocycle ready!");
        vehicle2.sendCreated("Motorcycle ready!");
        vehicle3.sendCreated("Car ready!");
        vehicle4.sendCreated("Trailer ready!");
    }
}
