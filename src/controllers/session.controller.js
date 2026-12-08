import { config } from "../config/config.js";
import { SessionService } from "../services/sessions.services.js";

export class SessionController {
    static register = async (req, res) => {

        try {
            const userData = req.body;

            const newUser = await SessionService.register(userData);

            // Respuesta 201
            res.status(201).json({
                status: "success",
                payload: newUser
            });
            
        } catch (error) {
            // MongoDB cod 11000 violación de indice único
            // if (error.code === 11000) {
            //     return res.status(409).json({
            //         status: "error",
            //         message: "El email ya se encuentra registrado"
            //     });
            // }

            // Captura si el servicio rechaza el email por texto o si MongoDB lanza el índice único (11000)
            if (error.message.includes("registrado") || error.code === 11000) {
                return res.status(409).json({
                    status: "error",
                    message: "El email ya se encuentra registrado"
                });
            }
            // Errores
            if (error.statusCode) {
                return res.status(error.statusCode).json({
                    status: "error",
                    message: error.message
                })
            }
            
            // console.log(error);
            res.status(500).json({
                status: "error",
                message: "Error interno del servidor"
            });
        }
    };

    static login = async (req, res) => {
        
        try {
            const token = await SessionService.loginStateless(req.body ?? {});

            res.cookie('currentUser', token, {
                httpOnly: true,
                sameSite: 'lax',
                secure: config.nodeEnv === 'production',
                maxAge: 3600
            })
            res.status(200).json({
                status: 'success',
                message: 'Login Correcto'
            })

        } catch (error) {
            
            // Errores
            if (error.statusCode) {
                return res.status(error.statusCode).json({
                    status: "error",
                    message: error.message
                })
            }
            
            console.log(error);
            res.status(500).json({
                status: "error",
                message: "Error interno del servidor"
            });
        }
        
    }

    static logout = async (req, res) => {
        res.clearCookie('currentUser');

        res.status(200).json({
            status: 'success',
            message: 'Sesión cerrada'
        })
    }

    // Stateless
    static loginStateless = async (req, res) => {
        try {
            const token = await SessionService.loginStateless(req.body ?? {});

            res.cookie('currentUser', token, {
                httpOnly: true,
                sameSite: 'lax',
                secure: config.nodeEnv === 'production',
                macAe: 3600000
            })
            res.status(200).json({
                status: 'success',
                message: 'Login Correcto'
            })

        } catch (error) {
            
            // Errores
            if (error.statusCode) {
                return res.status(error.statusCode).json({
                    status: "error",
                    message: error.message
                })
            }
            
            console.log(error);
            res.status(500).json({
                status: "error",
                message: "Error interno del servidor"
            });
        }
        
    }

    static current = async (req, res) => {
        res.status(200).json({ status: 'success', payload: req.user });
    }
}