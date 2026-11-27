import { Router } from "express";
import { authController } from "./auth.controller";
import validate from "../../middleware/validate.middleware";
import { signupSchema } from "./auth.validation";

const router = Router();

router.post("/signup",validate(signupSchema),authController.signup);

export const authRoute = router;