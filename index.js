import e from "express";
import "dotenv/config"

const app = e();
const PORT = process.env.PORT ?? 3000

app.get("/", (req, res)=>{
    res.json({message: "A basic node.js server on which reverse proxy apply thorgh caddy"})
})

app.get("/error", (req, res)=>{
    throw new Error("Error testing")
})

app.get("/headers", (req, res)=>{
    res.json({Host: req.headers["host"], realIP: req.headers["x-real-ip"], forwarded: req.headers["x-forwarded-for"], forwardedPort: req.headers["x-forwarded-proto"]})
})

app.listen(PORT, () => {
    console.log(`App listen on port ${PORT}`)
})
