import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  quantity = signal<number>(11);
  price = signal<number>(5);
  total:any;
  ngOnInit(): void {
    this.calc();
    this.calcSignals();
    this.getTotal();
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
  getTotal() {
    this.total = computed(() => this.quantity() * this.price());
  }

  onQuantityChange(newQuanatity: number) {
    this.quantity.set(newQuanatity);
    this.getTotal();
  }

}
