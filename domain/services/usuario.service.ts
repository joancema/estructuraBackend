import { Usuario } from '../entities/usuario.entity';
import { CreateUsuarioDto } from '../dto/create-usuario.dto';

export class UsuarioService {
  private usuarios: Usuario[] = [];

  create(data: CreateUsuarioDto): Usuario {
    const nuevo: Usuario = { id: Date.now(), ...data };
    this.usuarios.push(nuevo);
    return nuevo;
  }

  findAll(): Usuario[] {
    return this.usuarios;
  }
}