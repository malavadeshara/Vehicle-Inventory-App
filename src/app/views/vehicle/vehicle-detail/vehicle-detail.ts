import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { VehicleService } from '../../../services/vehicle.service';
import { Vehicle } from '../../../models/vehicle/vehicle.model';

@Component({
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './vehicle-detail.html',
  styleUrls: ['./vehicle-detail.css']
})
export class VehicleDetailComponent implements OnInit {

  vehicle!: Vehicle;

  constructor(
    private route: ActivatedRoute,
    private vehicleService: VehicleService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) return;

    this.vehicleService.getVehicleById(id).subscribe({
      next: (res: any) => {
        this.vehicle = res?.data ?? res;
      },
      error: err => {
        console.error('Failed to load vehicle', err);
      }
    });
  }
}