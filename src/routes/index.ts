import { Router } from "express";
import { API_PATHS } from "../constants/PATHS";
import { healthcheck, index } from "../controllers/misc.controllers";

const router: Router = Router();

router.get(API_PATHS._, index);
router.get(API_PATHS.HEALTHCHECK, healthcheck);

export default router;
