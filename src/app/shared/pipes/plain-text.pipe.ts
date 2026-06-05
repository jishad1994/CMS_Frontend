import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plainText',
  standalone: true
})
export class PlainTextPipe implements PipeTransform {
  transform(value: string): string {
    const temporaryElement = document.createElement('div');
    temporaryElement.innerHTML = value;
    return temporaryElement.textContent ?? temporaryElement.innerText ?? '';
  }
}
