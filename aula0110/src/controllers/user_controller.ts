import { error } from "console";
import { Request, Response } from "express";

/* 
         Controle 
1. Receber as requições HTTP
2. Validar dados
3. Validar regras de negocio
4. Comunicar com a camada MODEL
 */


//Parte 1 -> funções que caregam paginas 

//Função que carrega a pagina de login
export function show_login (req: Request, res: Response){
    res.render('login', {
        message: {
            type: 'success',
            value: 'teste erro',
            
        }
    });
}

//Função que carrega a pagina de usuarios
export function show_list(req: Request, res: Response){
    res.render('listar_usuario');
}

export function show_register (req: Request, res: Response){
    res.render('login')
}

//Parte 2 -> funções do CRUD

export function register (req: Request, res: Response){
    const { name, email, password} = req.body;
   if (!name || ! email || !password) {
    return res.render('login', {
        message: {
            type: 'error',
            value: 'Preencha todos os campos!'
        }
    })
   } 
    res.render('login')
    
}

