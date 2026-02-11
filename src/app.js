// import express from "express";
// import earningsRoutes from "./routes/earnings.routes.js";

// const app = express();

// app.use(express.json());

// app.use("/api/earnings", earningsRoutes);

// app.get("/", (req, res) => {
//   res.send("NSE Earnings Backend Running ✅");
// });

// export default app;



import express from "express";
import earningsRoutes from "./routes/earnings.routes.js";
import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db.js";

// 🔥 THIS LINE IS MANDATORY
import "./jobs/fetchEarnings.job.js";

const app = express();

app.use(express.json());

app.use("/api/earnings", earningsRoutes);

app.get("/", (req, res) => {
  res.send("NSE Earnings Backend Running ✅");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    try{
        connectDB();
        console.log("✅ DB Connected");
        console.log(`🚀 Server running on port ${PORT}`);
    }catch(e){ 
        console.log("Error:",e);
    }
  
});

export default app;







