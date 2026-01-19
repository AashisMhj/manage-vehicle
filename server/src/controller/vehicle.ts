import { Request, Response } from "express";
import { prisma } from "../services/prisma";
import { VehicleValidationSchema } from "../validation/";
import { redis } from "../services/redis";

export async function createVehicle(req: Request, res: Response) {
  try {
    console.log(req.body)
    const data = VehicleValidationSchema.parse(req.body);
    const insertedData = await prisma.vehicle.create({
      data: data,
    });
    res.json({
      msg: "Vehicle Added",
      data: insertedData,
    });
    return;
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server Error",
    });
    return;
  }
}

export async function getVehicles(req: Request, res: Response) {
  try {
    redis
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;

    const skip = (page - 1) * limit;
    const total = await prisma.vehicle.count();
    let vehicles = await prisma.vehicle.findMany({
      skip,
      take: limit,
      orderBy: { id: "asc" },
    });
    vehicles = await Promise.all(vehicles.map(async (el) => {
      let latest_telemetry = await redis.get(`vehicle:${el.id}`) 
      latest_telemetry = JSON.parse(latest_telemetry);
      return {
        ...el,
        latest_telemetry
      }
    }))
    res.json({
      msg: "Vehicles Listing fetched successfully",
      pageInfo: {
        page,
        limit,
        skip,
      },
      data: vehicles,
      total
    });
    return;
  } catch (error) {
    res.json({
      msg: "Server Error",
    });
    return;
  }
}

export async function getVehicle(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const parsedId = parseInt(id as string);
    if (!id || Number.isNaN(parsedId)) {
      res.status(400).json({
        msg: "Invalid Vehicle Id",
      });
      return;
    }
    const vehicle = await prisma.vehicle.findFirst({
      where: { id: parsedId },
    });
    res.json({
      msg: "Successfully fetch Vehicle Detail",
      data: vehicle,
    });
    return;
  } catch (error) {
    res.json({
      msg: "Server Error",
    });
    return;
  }
}

export async function getVehicleTelemetry(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const parsedId = parseInt(id as string);
    if (!id || Number.isNaN(parsedId)) {
      res.status(400).json({
        msg: "Invalid Vehicle Id",
      });
      return;
    }
    const {fromDate, toDate} = req.query;
    if(!fromDate || !toDate) {
        res.status(400).json({
            msg: 'Invalid fromDate or toDate'
        })
        return;
    }
    const telemetry = await prisma.vehicleTelemetry.findMany({
        where: {
            vehicleId: parsedId,
            timestamp: {
                gte: new Date(fromDate as string),
                lte: new Date(toDate as string)
            }
        },
        orderBy: {
          'timestamp': 'desc'
        }
    })
    res.json({
        msg: 'Successfully fetched Vehicle Telemetry',
        data: telemetry
    })
    return;
  } catch (error) {
    res.status(500).json({
        msg: 'Server Error'
    })
  }
}

export async function updateVehicle(req: Request, res: Response) {
  try {
    const { id } = req.params;
    console.log(id)
    const parsedId = parseInt(id as string);
    if (!id || Number.isNaN(parsedId)) {
      res.status(400).json({
        msg: "Invalid Vehicle Id",
      });
      return;
    }
    const data = VehicleValidationSchema.parse(req.body);
    const updatedData = await prisma.vehicle.update({
      where: { id: parsedId },
      data,
    });
    res.json({
      msg: "Vehicle Updated",
      data: updatedData,
    });
    return;
  } catch (error) {
    res.status(500).json({
      msg: "Server Error",
    });
    return;
  }
}

export async function deleteVehicle(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const parsedId = parseInt(id as string);
    if (!id || Number.isNaN(parsedId)) {
      res.status(400).json({
        msg: "Invalid Vehicle Id",
      });
      return;
    }
    const vehicle = await prisma.vehicle.delete({
      where: { id: parsedId },
    });
    res.json({
      msg: "Vehicle Deleted",
      data: vehicle,
    });
    return;
  } catch (error) {
    res.status(500).json({
      msg: "Server Error",
    });
    return;
  }
}
