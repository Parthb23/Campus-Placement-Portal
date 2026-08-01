const authService = require("../services/auth.service");
const {
    registerSchema,
    loginSchema,
} = require("../validations/auth.validation");

const register = async (req, res) => {
    try {
        const validation = registerSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues,
            });
        }

        await authService.register(validation.data);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
        });
    } catch (error) {
        if (error.message === "Email already exists") {
            return res.status(409).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const validation = loginSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues,
            });
        }

        const data = await authService.login(validation.data);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data,
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    register,
    login,
};