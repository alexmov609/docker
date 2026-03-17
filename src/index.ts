import express from "express";
import prisma from "./db";

const app = express();
app.use(express.json());

app.get("/", async (_req, res) => {
    const users = await prisma.user.findMany();
    res.json({ message: "OK", users });
});


app.post("/create-user", async (_req, res) => {
    const { name, email } = _req.body;
    await prisma.user.create({
        data: {
            name,
            email,
        },
    });

    res.json({ success: true, code: 200, message: "User created" });
});

app.listen(3000, () => console.log("Server running on port 3000"));