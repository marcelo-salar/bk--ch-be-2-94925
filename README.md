# ch-be-2-94925

# step
- npm init
- estructura de carpetas
- npm i express mongoose dotenv
- npm i cookie-parser 
- npm i jsonwebtoken (JWT)
- npm install cookie-parser

# Endpoint
http://localhost:3000/api/sessions/register


# Apellido o nombre  requrido 
{
  "first_name": "",
  "last_name": "",
  "email": "marcelo@gmail.com",
}
## Respuesta Email repetido
{
  "status": "error",
  "message": "Faltan campos obligatorios o son invalidos"
}

# Email repetido
{
  "first_name": "Marcelo",
  "last_name": "Salar",
  "email": "marcelo@gmail.com",
}
## Respuesta Email repetido
{
  "status": "error",
  "message": "El email ya se encuentra registrado"
}

# Contraseña Requerida
{
  "first_name": "Marcelo",
  "last_name": "Salar",
  "email": "marcelo@gmail.com",
  "password": ""
}
## Respuesta Contraseña Requerida
{
  "status": "error",
  "message": "Faltan campos obligatorios o son invalidos"
}

## Formato de email incorrecto
{
  "status": "error",
  "message": "Formato de email invalido"
}

## Respuesta endpoint 
{
  "status": "success",
  "payload": {
    "id": "6af11bcb2b59b2a57a794f9b",
    "first_name": "Marcelo",
    "last_name": "Salar",
    "email": "marcelo@gmail.com",
    "role": "user"
  }
}

# CLASE 3
  http://localhost:3000/api/sessions/stateless/login
  {
    "email": "marcelo@mail.com",
    "password": "Secreta123"
  }
  # respuesta. 401
  {
    "status": "error",
    "message": "Credenciales invalidas"
  }
  # respuesta. 200
  {
    "status": "success",
    "message": "Login Correcto"
  }

  http://localhost:3000/api/sessions/current
  # respuesta. 401
  {
    "status": "error",
    "message": "No autenticado"
  }
  # respuesta. 200
  {
    "status": "success",
    "payload": {
      "id": "6b183811d58460bd4c319387",
      "email": "marcelo@mail.com",
      "role": "user"
    }
  }

  http://localhost:3000/api/sessions/logout
  # respuesta. 200
  {
    "status": "success",
    "message": "Sesión cerrada"
  }



