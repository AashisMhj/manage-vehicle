import axios from "axios";
import type { VehicleFormType } from "../types";
const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export async function getVehicles(page: number, limit: number) {
  const res = await axios.get(
    `${SERVER_URL}api/vehicles?page=${page}&limit=${limit}`,
  );
  return res;
}
export async function getVehicleDetail(id: number) {
  const res = await axios.get(`${SERVER_URL}api/vehicle/${id}`)
  return res;
}
export async function getVehicleTelemetry(id: number, fromDate: string, toDate: string) {
  const res = await axios.get(`${SERVER_URL}api/vehicle/${id}/telemetry?fromDate=${fromDate}&toDate=${toDate}`)
  return res
}
export async function addVehicle(data: VehicleFormType) {
  const res = await axios.post(`${SERVER_URL}api/vehicle`, data);
  return res;
}

export async function updateVehicle(id: number, data: VehicleFormType) {
  const res = await axios.put(`${SERVER_URL}api/vehicle/${id}`, data);
  return res;
}

export async function deleteVehicle(id: number) {
  const res = await axios.delete(`${SERVER_URL}api/vehicle/${id}`);
  return res;
}
