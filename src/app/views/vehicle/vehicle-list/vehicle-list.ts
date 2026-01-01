import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { VehicleCardComponent } from './../vehicle-card.component/vehicle-card.component';
import { NavbarComponent } from '../../shared/navbar/navbar';

import { Vehicle } from '../../../models/vehicle/vehicle.model';
import { VehicleService } from '../../../services/vehicle.service';

@Component({
  standalone: true,
  selector: 'app-vehicle-list',
  imports: [
    CommonModule,
    FormsModule,
    VehicleCardComponent,
    NavbarComponent
  ],
  templateUrl: './vehicle-list.html'
})
export class VehicleListComponent implements OnInit {

  vehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];

  searchTerm = '';
  sortOption = '';
  stockFilter = 'all';

  constructor(private vehicleService: VehicleService) { }

  ngOnInit(): void {
    this.loadVehicles();
  }

  private loadVehicles(): void {
    this.vehicleService.getAllVehicles().subscribe({
      next: (res: any) => {
        console.log('Raw API response:', res);

        // 🔍 Defensive response handling
        if (Array.isArray(res)) {
          this.vehicles = res;
        } else if (Array.isArray(res?.data)) {
          this.vehicles = res.data; // common backend pattern
        } else {
          console.error('Unexpected API response format:', res);
          this.vehicles = [];
        }

        console.log('Vehicles assigned:', this.vehicles);
        this.applyFilters();
      },
      error: (err) => {
        console.error('Failed to load vehicles:', err);
        this.vehicles = [];
      }
    });
  }

  applyFilters(): void {
    if (!Array.isArray(this.vehicles)) {
      console.error('vehicles is not iterable:', this.vehicles);
      this.filteredVehicles = [];
      return;
    }

    let data: Vehicle[] = [...this.vehicles];

    /* Search */
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      data = data.filter(v =>
        v.name?.toLowerCase().includes(term)
      );
    }

    /* Stock filter */
    if (this.stockFilter === 'in') {
      data = data.filter(v => v.inStock === true);
    } else if (this.stockFilter === 'out') {
      data = data.filter(v => v.inStock === false);
    }

    /* Sorting */
    if (this.sortOption === 'name') {
      data.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortOption === 'price') {
      data.sort((a, b) => a.price - b.price);
    }

    this.filteredVehicles = data;
  }
}