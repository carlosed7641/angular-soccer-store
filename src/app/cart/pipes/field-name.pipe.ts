import { Pipe, PipeTransform } from '@angular/core';

const fields: {[key: string]: string} =  {
  firstName: 'Nombre',
  lastName: 'Apellido',
  email: 'Correo electrónico',
  address: 'Dirección',
  city: 'Ciudad',
  state: 'Departamento',
}

@Pipe({
  name: 'formatFieldName'
})
export class FormatFieldNamePipe implements PipeTransform {
  transform(value: string): string {
    return fields[value] || value;
  }
}
