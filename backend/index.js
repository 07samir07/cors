import express from "express"; //this works asynchornously matlab commonjs me ni chalega
const app = express();
app.get("/", (req, res) => {
  res.send("Server is ready");
});

//get a list of 5jokes
app.get("/api/pokemons", (req, res) => {
  const pokemons = [
    {
      id: 1,
      title: "Dragon",
      content: "Rayquaza",
    },
    {
      id: 2,
      title: "Water type",
      content: "Bulbasaur",
    },
    {
      id: 3,
      title: "Fighting Type",
      content: "Hitmonchan",
    },
  ];
  res.send(pokemons);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Serve at http://localhost:${port}`);
});
