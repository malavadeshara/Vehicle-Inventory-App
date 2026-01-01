import { VehicleDimensions } from "./vehicle-dimensions.model";
import { VehicleSpecifications } from "./vehicle-specifications.model";

export interface Vehicle {
  id: number;
  name: string;
  model: string;
  year: number;
  images: string[];
  price: number;
  currency: string;
  ageInShowroom: string;
  inStock: boolean;
  shortDescription: string;
  specifications: VehicleSpecifications;
  dimensions: VehicleDimensions;
  features: string[];
  detailedDescription: string;
}