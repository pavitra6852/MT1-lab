import express from "express";

const app = express();

app.use(express.json());

let vehicles = [
    {
        id: 1,
        vehicleName: "Hyundai Creta",
        vehicleNumber: "HR26AB1234",
        type: "SUV",
        price: 1500000
    },
    {
        id: 2,
        vehicleName: "Tata Nexon",
        vehicleNumber: "UP16CD5678",
        type: "SUV",
        price: 1200000
    },
    {
        id: 3,
        vehicleName: "Honda City",
        vehicleNumber: "DL8EF9012",
        type: "Sedan",
        price: 1400000
    }
];


function isValid(vehicle) {
    return vehicle &&
        Number.isInteger(vehicle.id) &&
        vehicle.vehicleName &&
        vehicle.vehicleNumber &&
        vehicle.type &&
        typeof vehicle.price === "number" &&
        vehicle.price > 0;
}

app.get("/vehicles", (req, res) => {
    res.json(vehicles);
});

app.get("/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const vehicle = vehicles.find(v => v.id === id);

    if (!vehicle) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    res.json(vehicle);
});


app.post("/vehicles", (req, res) => {
    const vehicle = req.body;

    if (!isValid(vehicle)) {
        return res.status(400).json({
            message: "Invalid or missing vehicle details"
        });
    }

    if (vehicles.some(v => v.id === vehicle.id)) {
        return res.status(400).json({
            message: "Vehicle ID already exists"
        });
    }

    vehicles.push(vehicle);

    res.status(201).json({
        message: "Vehicle added successfully",
        vehicle
    });
});

app.put("/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = vehicles.findIndex(v => v.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    const updated = {
        ...vehicles[index],
        ...req.body,
        id
    };

    if (!isValid(updated)) {
        return res.status(400).json({
            message: "Invalid vehicle details"
        });
    }

    vehicles[index] = updated;

    res.json({
        message: "Vehicle updated successfully",
        vehicle: updated
    });
});

app.delete("/vehicles/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = vehicles.findIndex(v => v.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Vehicle not found"
        });
    }

    vehicles.splice(index, 1);

    res.json({
        message: "Vehicle deleted successfully"
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    res.status(400).json({
        message: "Invalid request"
    });
});

app.listen(4000, () => {
    console.log("Express Server running at http://localhost:4000");
});