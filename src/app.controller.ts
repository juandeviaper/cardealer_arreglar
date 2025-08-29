import { Controller, Get,Post,Patch } from '@nestjs/common';
@Controller()
export class AppController {
  //Endpoint
  //metodo de una clase
  //que recibe una request
  //y puede enviar una response
  @Get()
  getMensaje(): string {
    return "aqui se van a consultar datos";
  }


  //despues de los dos puntos
    //va el tipo de dato
    // :lo que va volver la funcion
    // con el return
    // //
  @Post()
  crear (): string{
    return"Aqui van a registrar datos";
  }

  @Patch()
  actualizar(): string {
    return "millo"

  }

}
