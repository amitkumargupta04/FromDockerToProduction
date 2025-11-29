import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors(
    {
        origin:[
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:3000" // serve
        ],
        methods:["GET","POST","PUT","PATCH", "DELETE"],
        credentials:true,
        allowedHeaders:["Content-Type","Authorization"],
    }
))


app.use("/api/message", (req, res) =>{
    res.json({message: "Hello from the backend!"});
})
//Api Test
app.use("/", (req, res) => {
  res.send("API is working properly");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});