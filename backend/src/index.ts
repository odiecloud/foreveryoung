import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import "express-async-errors";
import toursRouter from "./routes/tours";
import countriesRouter from "./routes/countries";
import regionsRouter from "./routes/regions";
import usersRouter from "./routes/users";
import bookingsRouter from "./routes/bookings";
import systemSettingsRouter from "./routes/systemSettings";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(morgan("dev"));

// Simple CORS middleware for development
app.use((req, res, next) => {
  const origin = req.headers.origin || '*';
  res.header('Access-Control-Allow-Origin', origin === 'null' ? '*' : origin as string);
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use("/api/tours", toursRouter);
app.use("/api/countries", countriesRouter);
app.use("/api/regions", regionsRouter);
app.use("/api/users", usersRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/system-settings", systemSettingsRouter);

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
