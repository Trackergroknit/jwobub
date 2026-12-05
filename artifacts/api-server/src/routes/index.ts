// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import symbolsRouter from "./symbols.js";
import analysisRouter from "./analysis.js";
import agentsRouter from "./agents.js";
import streamRouter from "./stream.js";
import agentsMcpRouter from "./agents-mcp.js";
import ledgerRouter from "./ledger.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(symbolsRouter);
router.use(analysisRouter);
router.use(agentsRouter);
router.use(streamRouter);
router.use(agentsMcpRouter);
router.use(ledgerRouter);

export default router;
