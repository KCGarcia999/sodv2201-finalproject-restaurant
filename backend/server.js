import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import pool from "./config/db.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("SRMS API is running!");
});

app.post("/api/signup", async (req, res) => {
    try {
        const { email, password, role } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const sql = "insert into users (email, password_hash, role) values (?,?,?)";
        const [result] = await pool.execute(sql, [email, passwordHash, role]);
        res.status(201).json({ message: "User registration was successful", userId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: "Registration failed", error: error.message });
    }
});

app.post("/api/signin", async (req, res) => {
    try {
        const { email, password } = req.body;
        const sql = "select * from users where email = ?";
        const [rows] = await pool.execute(sql, [email]);
        const user = rows[0];

        if(!user){
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);

        if(!isMatch){
            return res.status(401).json({ message: "Invalid email or password" });
        }

        res.json({ message: "Signin was successful!", userId: user.user_id, email: user.email, role: user.role });
    } catch(error) {
        res.status(500).json({ message: "Signin failed...", error: error.message });
    }
});

app.post("/api/products", async (req, res) => {
    try {
        const { product_name, product_category, product_restrictions, product_price, product_isAvailable } = req.body;
        const sql = "insert into products (product_name, product_category, product_restrictions, product_price, product_isAvailable) values (?,?,?,?,?)";
        const [result] = await pool.execute(sql, [product_name, product_category, product_restrictions, product_price, product_isAvailable]);

        res.status(201).json({ message: "Product added successfully!", productId: result.insertId });
    } catch(error) {
        res.status(500).json({ message: "Product addition failed...", error: error.message });
    }
});

app.post("/api/orders", async (req, res) => {
    try {
        const { user_id, products } = req.body;
        const sql = "insert into orders (user_id, products) values (?, ?)";
        const [result] = await pool.execute(sql, [user_id, products]);

        res.status(201).json({ message: "This order was successful!", orderId: result.insertId });
    } catch(error) {
        res.status(500).json({ message: "This order didn't go through...", error: error.message });
    }
});

app.post("/api/reservations", async (req, res) => {
    try {
        const { user_id, date, people, reservation_type } = req.body;
        const sql = "insert into reservations (user_id, date, people, reservation_type) values (?,?,?,?)";
        const [result] = await pool.execute(sql, [user_id, date, people, reservation_type]);

        res.status(201).json({ message: "Reservation successful!", reservationId: result.insertId })
    } catch(error) {
        res.status(500).json({ message: "Reservation didn't go through...", error: error.message });
    }
});

app.get("/api/users", async (req, res) => {
    try {
        const [rows] = await pool.execute("SELECT user_id, email, role FROM users");
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve users",
            error: error.message
        });
    }
});

app.get("/api/products", async (req, res) => {
    try {
        const [rows] = await pool.execute("SELECT * FROM products");
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve products",
            error: error.message
        });
    }
});

app.get("/api/orders", async (req, res) => {
    try {
        const [rows] = await pool.execute("SELECT * FROM orders");
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve orders",
            error: error.message
        });
    }
});

app.get("/api/reservations", async (req, res) => {
    try {
        const [rows] = await pool.execute("SELECT * FROM reservations");
        res.json(rows);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve products",
            error: error.message
        });
    }
});

app.use((req, res) => {
    res.status(404).json({ message: "API endpoint not found" });
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});