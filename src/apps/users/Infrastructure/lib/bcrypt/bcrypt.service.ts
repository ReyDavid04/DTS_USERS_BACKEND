import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class BcryptService {
    /**
     * Hashea una contraseña con bcryptjs
     * @param plainPassword Contraseña en texto plano
     * @param saltRounds Número de salt rounds (default: 10)
     * @returns Promise<string> - Contraseña hasheada
     */
    async hash(plainPassword: string, saltRounds: number = 10): Promise<string> {
        return bcrypt.hash(plainPassword, saltRounds);
    }

    /**
     * Compara una contraseña en texto plano con su hash
     * @param plainPassword Contraseña en texto plano
     * @param hashedPassword Contraseña hasheada
     * @returns Promise<boolean> - True si coinciden, False si no
     */
    async compare(plainPassword: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(plainPassword, hashedPassword);
    }

    /**
     * Genera un salt aleatorio
     * @param saltRounds Número de salt rounds (default: 10)
     * @returns Promise<string> - Salt aleatorio
     */
    async genSalt(saltRounds: number = 10): Promise<string> {
        return bcrypt.genSalt(saltRounds);
    }
}
