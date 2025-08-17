import express, { response } from "express"; 
import bodyParser from "body-parser"; 
import axios from "axios"; 

const app = express(); 
const port = 3000; 

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?safe-mode");
    res.render("index.ejs", {
setup: response.data.setup, 
delivery: response.data.delivery, 
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.listen(port, () => console.log(`Server running on port ${port}`));