// src/hooks.server.ts
import {type Handle, redirect} from '@sveltejs/kit';
import type {UserPermissions} from "$lib";

//No handle, você precisa retornar uma resposta de redirecionamento
export const handle: Handle = async ({ event, resolve }) => {
    const publicPaths = ['/login', '/cadastro', 'esquecisenha'];
    //console.log(event.url.pathname);
    if (publicPaths.includes(event.url.pathname)) {
        return resolve(event);
    }

    const sessionId = event.cookies.get('session_id');
    if (sessionId) {
        event.locals.user = {
            user: {
                id: 1,
                name: 'Maria Silva',
                email: 'mariasilva@example.com',
                password_hash: 'hash_da_maria'
            },
            list_screens: [
                {
                    id: 1,
                    name: 'Dashboard'
                }
            ]
        };
    } else {
        throw redirect(302, '/login');
    }

    return resolve(event);
};
