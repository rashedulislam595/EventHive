import { Router } from "express";
import { authController } from "./auth.controller";
import validate from "../../middleware/validate.middleware";
import { loginSchema, signupSchema } from "./auth.validation";

const router = Router();

router.post("/signup",validate(signupSchema),authController.signup);
router.post("/login",validate(loginSchema),authController.login)

export const authRoute = router;