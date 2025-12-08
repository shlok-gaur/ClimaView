import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const port = 3000;
const app = express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req,res)=> {
    res.render("index.ejs");
})




app.post("/weather", async (req, res) => {
    const latitude = req.body.latitude;
    const longitude = req.body.longitude;
    const url = (`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,visibility&past_days=2&forecast_days=10`);

    try {
    const response = await axios.get(url);
    const result = response.data;
    console.log(result);
res.render("index.ejs", { data: result, error: null });
  } catch (err) {
  res.render("index.ejs", { data: null, error: err.message });
}
  }

);










app.listen(port, () => {
  console.log(`Server running on port ${port}.`);
});