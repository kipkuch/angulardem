import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-success-alert',
  template: `
    <h2>success-alert works!</h2>
    <warning-alert></warning-alert>`,
  styles: [`
    h2 {
      color: green;
    }`]
})
export class SuccessAlertComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
