import express from "express";
import http from "http";
import morgan from "morgan";
import dotenv from "dotenv";
import "express-async-errors";
import toursRouter from "./routes/tours";
import countriesRouter from "./routes/countries";
import regionsRouter from "./routes/regions";
import usersRouter from "./routes/users";
import bookingsRouter from "./routes/bookings";
import systemSettingsRouter from "./routes/systemSettings";
import subscriptionLeadsRouter from "./routes/subscriptionLeads";
import notificationsRouter from "./routes/notifications";
import contactMessagesRouter from "./routes/contactMessages";
import storeRouter from "./routes/storeProducts";

dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

app.use(morgan("dev"));

const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:5173',
  process.env.FRONTEND_URL,
  'https://iforeveryoungtours.com',
  'https://www.iforeveryoungtours.com',
].filter(Boolean) as string[];

app.use((req, res, next) => {
  const origin = req.headers.origin || '';
  const isAllowed = ALLOWED_ORIGINS.includes(origin) ||
    /\.iforeveryoungtours\.com$/.test(origin) ||
    /\.iforeveryoung\.com$/.test(origin) ||
    /\.forveryoungtours\.pages\.dev$/.test(origin);
  if (isAllowed) {
    res.header('Access-Control-Allow-Origin', origin);
    res.header('Access-Control-Allow-Credentials', 'true');
  }
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'Forever Young Tours API' });
});

app.get('/', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'Forever Young Tours API' });
});

app.use("/api/tours", toursRouter);
app.use("/api/countries", countriesRouter);
app.use("/api/regions", regionsRouter);
app.use("/api/users", usersRouter);
app.use("/api/bookings", bookingsRouter);
app.use("/api/system-settings", systemSettingsRouter);
app.use("/api/subscription-leads", subscriptionLeadsRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/contact-messages", contactMessagesRouter);
app.use("/api/store", storeRouter);

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

const server = http.createServer({ maxHeaderSize: 131072 }, app);
server.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
