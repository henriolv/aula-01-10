import { Request, Response } from "express";
import { UserRole } from "../enums/user_role";
import { connection } from "../infra/connection";

// Tipos

//Definição 
export type User = {
    id?: number,
    name: String,
    email: string,
    password: string,
    role: UserRole,
    createdAt?: string,
};

// FUNÇÕES DE CONEXÃO COM O BANCO

// GET
export async function getUsers(user: User) {
   const { rows } =  await connection.query('SELECT * FROM user;');

   return rows
};

// POST
export async function postUser(user: User) {
    await connection.query('INSERT INTO user(name, email, password, role) VALUES($1, $2, $3, $4);',
        [
            user.name, user.email, user.password, user.role
        ]
    );
};

// PUT
export async function putUser(user: User) {
        await connection.query(`UPDATE user SET name = $1, email = $2, password = $3, role = $4 WHERE id = $5;`,
        [
            user.name, user.email, user.password, user.role, user.id
        ]
    );
};

// DELETE, apaga um usuario no banco pelo seu Id
export async function deleteById(id: String) {
    await connection.query('DELETE FROM USER user WHERE id = $1;',[id]
    );
};

//Busca um usuario no banco pelo seu Id
export async function GetById(id: String) {
    const {rows} = await connection.query(
        'SELECT * FROM user WHERE id=$1',
        [id]
    );
    return rows[0];
}