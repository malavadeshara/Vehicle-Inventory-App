import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-vehicle-card',
  imports: [CommonModule, RouterModule],
  templateUrl: './vehicle-card.component.html',
  styleUrls: ['./vehicle-card.component.css']
})
export class VehicleCardComponent implements OnInit {

  @Input() vehicle: any;
  carouselId!: string;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.carouselId =
      'vehicleCarousel-' + Math.random().toString(36).substring(2, 9);
  }

  openDetails(): void {
    this.router.navigate(['/vehicles', this.vehicle.id]);
  }
}