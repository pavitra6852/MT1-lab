import http from "http";
import fs from "fs";

const vehicles = [
    {
        id: 1,
        vehicleName: "Hyundai Creta",
        vehicleNumber: "HR26AB1234",
        type: "SUV",
        price: 1500000
    }
];

const server = http.createServer((req, res) => {

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, {"Content-Type": "text/html"});
        res.end("<h1>Welcome to Vehicle Management System</h1>");
    }

    else if (req.url === "/vehicles" && req.method === "GET") {
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(vehicles));
    }

    else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, {"Content-Type": "text/plain"});
        res.end("Vehicle Management Application using Node.js");
    }

    else if (req.url === "/info" && req.method === "GET") {
        fs.readFile("./public/info.html", "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, {"Content-Type": "text/plain"});
                return res.end("Error reading file");
            }
            res.writeHead(200, {"Content-Type": "text/html"});
            res.end(data);
        });
    }

    else if (req.url === "/add-vehicle" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const vehicle = JSON.parse(body);

                if (!vehicle || !vehicle.id ||
                    !vehicle.vehicleName || !vehicle.vehicleNumber ||
                    !vehicle.type || !vehicle.price) {
                    res.writeHead(400, {"Content-Type": "application/json"});
                    return res.end(JSON.stringify({
                        message: "Missing required fields"
                    }));
                }

                vehicles.push(vehicle);

                res.writeHead(201, {"Content-Type": "application/json"});
                res.end(JSON.stringify({
                    message: "Vehicle added successfully",
                    vehicle
                }));

            } catch (error) {
                res.writeHead(400, {"Content-Type": "application/json"});
                res.end(JSON.stringify({message: "Invalid JSON"}));
            }
        });
    }

    else {
        res.writeHead(404, {"Content-Type": "text/plain"});
        res.end("Route Not Found");
    }
});

server.listen(3000, () => {
    console.log("HTTP Server running at http://localhost:3000");
});