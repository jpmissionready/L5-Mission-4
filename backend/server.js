
import express from "express";
import "dotenv/config.js";

const app = express();

// Check if server is alive
app.get("/", (req, res) => 
    {
        res.send("Backend running");
    }
);

const PORT = process.env.PORT;

app.listen(PORT, () => 
        {
            console.log(`Server running on http://localhost:${PORT}`);
        }
    )
        .on("error", (err) => 
        {
            console.error(err);
        }
    );