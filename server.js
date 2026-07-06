 
/*require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// test route — just to confirm the server is running
app.get("/", (req, res) => {
    res.json({ message: "Amharic Bible API is running!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});*/

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const bibleRoutes = require("./routes/bible");

const app = express();

app.use(cors());
app.use(express.json());

// all bible routes live under /api
app.use("/api", bibleRoutes);

// test route
app.get("/", (req, res) => {
    res.json({ message: "Amharic Bible API is running!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});