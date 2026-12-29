import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html'
})
export class ParentComponent {
  persons = [
    { id: 1, name: 'Sara', age: 22, email: 'sara@mail.com' },
    { id: 2, name: 'Ali', age: 24, email: 'ali@mail.com' }
  ];
}