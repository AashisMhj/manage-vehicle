import { Flex, Table, Typography, notification, DatePicker } from "antd";
import type { TableProps } from "antd";
import { useCallback, useEffect, useState } from "react";
import { getVehicleDetail, getVehicleTelemetry } from "../services/api";
import type {
  TelemetryResType,
  TelemetryType,
  VehicleDetailResType,
  VehicleType,
} from "../types";
import { useParams } from "react-router-dom";
import dayjs, { Dayjs } from "dayjs";

const { Title } = Typography;
const { RangePicker } = DatePicker;

export default function TelemetryPage() {
  const { id } = useParams();
  const [api, contextHolder] = notification.useNotification();
  const [vehicle_telemetry, setVehicleTelemetry] = useState<
    Array<TelemetryType>
  >([]);
  const [vehicleDetail, setVehicleDetail] = useState<VehicleType | null>(null);
  const [selected_dates, setSelectedDates] = useState<
    [Dayjs | null, Dayjs | null]
  >([dayjs(), dayjs()]);
  const columns: TableProps<TelemetryType>["columns"] = [
    {
      title: "Time",
      dataIndex: "timestamp",
      key: "timestamp",
    },
    {
      title: "Speed km/h",
      dataIndex: "speed",
      key: "speed",
    },
    {
      title: "Location",
      dataIndex: "latitude",
      render: (_, currentItem) => {
        return (
          <Flex gap={2}>
            <span>{currentItem.longitude}</span>,
            <span>{currentItem.latitude}</span>
          </Flex>
        );
      },
    },
    {
      title: "Temperature(F)",
      dataIndex: "temperature",
      key: "temperature",
    },
  ];

  const fetchData = useCallback(async () => {
    const parsedId = Number(id);
    if (Number.isNaN(parsedId)) {
      api["error"]({
        title: "Invalid Vehicle Id",
      });
      return;
    }
    try {
      const vehicleDetailRes = await getVehicleDetail(parsedId);
      if (vehicleDetailRes) {
        setVehicleDetail((vehicleDetailRes.data as VehicleDetailResType).data);
      }
      if (selected_dates[0] && selected_dates[1]) {
        const res = await getVehicleTelemetry(
          parsedId,
          selected_dates[0]?.format("YYYY-MM-DD"),
          selected_dates[1].add(1, "day").format("YYYY-MM-DD"),
        );
        if (res) {
          const telemetryRes = res.data as TelemetryResType;
          setVehicleTelemetry(telemetryRes.data);
        }
      }
    } catch (error) {
      console.trace(error);
    }
  }, [selected_dates, api, id]);

  useEffect(() => {
    (() => {
      fetchData();
    })();
  }, [fetchData]);

  return (
    <>
      {contextHolder}
      <div>
        <Flex justify="space-between" align="center">
          {vehicleDetail ? (
            <Title>Vehicle Telemetry: {vehicleDetail.model}</Title>
          ) : (
            <div>Vehicle Telemetry</div>
          )}
          <RangePicker
            value={selected_dates}
            onChange={(dates) => {
              if (dates) setSelectedDates(dates);
            }}
          />
        </Flex>
        <Table<TelemetryType>
          columns={columns}
          dataSource={vehicle_telemetry}
          pagination={{
            pageSizeOptions: [10, 20, 50, 100],
          }}
        />
      </div>
    </>
  );
}
