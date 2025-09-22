import { Router } from "express";
import { forgetPassword, loginUser, registerUser } from "../controllers/user.controller.js";


const router = Router()

router.route("/register-user").post(registerUser)
router.route("/login-user").post(loginUser)
router.route("/forget-password").patch(forgetPassword)

export default router