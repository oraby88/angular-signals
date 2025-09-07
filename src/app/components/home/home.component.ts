import { Component, computed, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  ngOnInit(): void {
    this.calc();
    this.calcSignals();
  }
  calc() {
    let a = 5;
    let b = 3;

    const c = a + b;
    console.log(c);

    a = 10;
    console.log(c);
  }
  calcSignals() {
    const x = signal(5);
    const y = signal(3);

    const z = computed(() => x() + y());
    console.log(z());

    x.set(10);
    console.log(z());
  }
}
