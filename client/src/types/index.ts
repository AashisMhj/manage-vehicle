export type VehicleType = {
  id: number;
  model: string;
  vehicle_number_plate: string;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
  latest_telemetry?: TelemetryType;
};

export type VehiclesResType = {
  msg: string;
  pageInfo: {
    page: number;
    limit: number;
    skip: number;
  };
  data: Array<VehicleType>;
  total: number;
};
export type VehicleDetailResType = {
  msg: string;
  data: VehicleType;
};

export type VehicleFormType = Omit<
  VehicleType,
  "id" | "createdAt" | "updatedAt" | "is_active"
>;

export type TelemetryType = {
  vehicleId: number;
  timestamp: Date;
  speed: number;
  latitude: number;
  longitude: number;
  temperature: number;
};

export type TelemetryResType = {
  msg: string;
  data: Array<TelemetryType>;
};
