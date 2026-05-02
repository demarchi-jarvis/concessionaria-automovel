export enum FuelType {
  GASOLINE = 'Gasolina',
  ETHANOL = 'Etanol',
  FLEX = 'Flex',
  HYBRID = 'Híbrido',
  ELECTRIC = 'Elétrico',
  DIESEL = 'Diesel',
}

export enum Transmission {
  MANUAL = 'Manual',
  AUTOMATIC = 'Automático',
  CVT = 'CVT',
  SEMI_AUTO = 'Semi-automático',
}

export enum Drivetrain {
  FWD = 'Tração Dianteira',
  RWD = 'Tração Traseira',
  AWD = 'Tração Integral',
  FOUR_WD = '4x4',
}

export enum Category {
  SEDAN = 'Sedan',
  SUV = 'SUV',
  HATCH = 'Hatch',
  PICKUP = 'Pickup',
  SPORT = 'Esportivo',
}

export interface CarSpec {
  acceleration: string
  topSpeed: string
  horsepower: number
  torque: number
  engine: string
  consumption: string
}

export interface Car {
  id: string
  slug: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  category: Category
  fuelType: FuelType
  transmission: Transmission
  drivetrain: Drivetrain
  color: string
  featured: boolean
  images: string[]
  specs: CarSpec
  description: string
  badge?: string
}

export interface FilterState {
  cars: Car[]
  brand: string
  category: string
  transmission: string
  minPrice: number
  maxPrice: number
}
