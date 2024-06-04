import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatName'
})
export class FormatNamePipe implements PipeTransform {
  transform(value: string | undefined): string {
    if (!value) return '';
    return value.replace(/\s+/g, '-').toLocaleLowerCase();
  }
}
