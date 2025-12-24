const express = require("express");
const app = express();

app.use(express.json()); // to read JSON body


let cities = [
  { id: 1, name: "New York", country: "USA", population: 8000000 },
  { id: 2, name: "London", country: "UK", population: 9000000 }
];


const getNextId = () => {
  return cities.length > 0 ? Math.max(...cities.map(c => c.id)) + 1 : 1;
};


app.post("/cities", (req, res) => {
  const { name, country, population } = req.body;

  if (!name || !country) {
    return res.status(400).json({ message: "Name and country are required" });
  }

  const newCity = {
    id: getNextId(),
    name,
    country,
    population: population || 0
  };

  cities.push(newCity);
  res.status(201).json(newCity);
});


app.get("/cities", (req, res) => {
  res.json(cities);
});


app.get("/cities/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const city = cities.find(c => c.id === id);

  if (!city) {
    return res.status(404).json({ message: "City not found" });
  }

  res.json(city);
});


app.put("/cities/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const city = cities.find(c => c.id === id);

  if (!city) {
    return res.status(404).json({ message: "City not found" });
  }

  const { name, country, population } = req.body;

  city.name = name ?? city.name;
  city.country = country ?? city.country;
  city.population = population ?? city.population;

  res.json(city);
});

app.delete("/cities/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = cities.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "City not found" });
  }

  const deletedCity = cities.splice(index, 1);
  res.json(deletedCity[0]);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(" Server running on http://localhost:${PORT}");
});
