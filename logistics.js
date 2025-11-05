/*1. Create individual vehicles with properties like type, make, model, year, and
mileage.
2. Add a method to update the mileage of a vehicle when it is used.
3. Add a method to display the details of the vehicle in a user-friendly format.
4. Instantiate multiple vehicles from the class and test your methods.*/

//Tasks

/*1. Define the Vehicle Class:
○ The constructor should include properties: type, make, model, year,
and mileage.
○ Use default values for mileage (e.g., 0).*/
 /*2. Add Methods:
○ drive(distance): Increases the vehicle’s mileage by the given
distance (in kilometers or miles).
○ getDetails(): Returns a formatted string describing the vehicle’s
details.*/
/*3. Create and Use Vehicle Objects:
○ Instantiate at least three vehicle objects with different properties (e.g.,
a car, a truck, and a motorcycle).
○ Use the drive method to simulate trips and update mileage.
○ Use the getDetails method to print each vehicle’s updated
information.*/

class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }
  drive(distance) {
    if (distance > 0) {
      this.mileage += distance;
    } else {
      console.log("Distance must be a positive number.");
    }
  }

  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} km`;
  }
}
const car = new Vehicle("Car", "Honda", "CR-V", 2024, 15000);
console.log(car.getDetails()); 
const truck = new Vehicle("Truck", "Ford", "F-150", 2019,25000);
console.log(truck.getDetails());
const motorcycle = new Vehicle("Motorcycle", "HD", "CB500F", 2022, 5000);
console.log(motorcycle.getDetails());

// Simulate trips
car.drive(120);
truck.drive(300);
motorcycle.drive(180);  