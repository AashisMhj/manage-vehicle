import { Button, Flex, Table, Typography, notification } from "antd";
import type { TableProps } from "antd";
import { useCallback, useEffect, useState } from "react";
import {
  getVehicles,
  updateVehicle,
  deleteVehicle,
  addVehicle,
} from "../services/api";
import type { TelemetryType, VehicleFormType, VehiclesResType, VehicleType } from "../types";
import { Link } from "react-router-dom";
import {
  DeleteOutlined,
  EditOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import AddModal from "../components/AddModal";
import EditModal from "../components/EditModal";
import DeleteModal from "../components/DeleteModal";

const { Title } = Typography;

export default function HomePage() {
  const [api, contextHolder] = notification.useNotification();
  const [vehicles, setVehicles] = useState<Array<VehicleType>>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [viewCreateModal, setViewCreateModal] = useState(false);
  const [editVehicleItem, setEditVehicleItem] = useState<null | VehicleType>(
    null,
  );
  const [deleteVehicleItem, setDeleteVehicleItem] =
    useState<null | VehicleType>(null);

  const columns: TableProps<VehicleType>["columns"] = [
    {
      title: "Id",
      dataIndex: 'id',
      key: 'id'
    },
    {
      title: "Vehicle Model",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "Number Plate",
      dataIndex: "vehicle_number_plate",
      key: "vehicle_number_plate",
    },
    {
      title: "Status",
      dataIndex: "is_active",
      key: "is_active",
      render: (active) => {
        if (active) return <span style={{ color: "green" }}>Active</span>;
        else return <span style={{ color: "red" }}>Inactive</span>;
      },
    },
    {
      title: "Last Location",
      dataIndex: 'latest_telemetry',
      render: (latest_telemetry:TelemetryType) =>{
        if (!latest_telemetry){
          return <span>N/A</span>
        }
        return <span>{latest_telemetry.longitude}, {latest_telemetry.latitude}</span>

      }
    },
    {
      title: "Actions",
      dataIndex: "id",
      key: "id",
      render: (id, currentItem) => {
        return (
          <Flex gap={10}>
            <Link to={`/${id}/telemetry`}>
              <Button>
                <FileTextOutlined />
              </Button>
            </Link>
            <Button onClick={() => setEditVehicleItem(currentItem)}>
              <EditOutlined />
            </Button>
            <Button
              onClick={() => setDeleteVehicleItem(currentItem)}
              color="danger"
            >
              <DeleteOutlined />
            </Button>
          </Flex>
        );
      },
    },
  ];
  const fetchData = useCallback(async () => {
    try {
      const res = await getVehicles(page, limit);
      if (res) {
        const vehicleRes = res.data as VehiclesResType;
        setVehicles(vehicleRes.data);
        setTotal(vehicleRes.total);
      }
    } catch (error) {
      console.trace(error);
    }
  }, [page, limit]);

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
          <Title>Manage Vehicle</Title>
          <Button onClick={() => setViewCreateModal(true)}>Add Vehicle</Button>
        </Flex>
        <Table<VehicleType>
          columns={columns}
          dataSource={vehicles}
          pagination={{
            current: page,
            pageSize: limit,
            total: total,
            pageSizeOptions: [10, 20, 50, 100]
          }}
          onChange={(pagination) => {
            if (pagination.current) setPage(pagination.current);
            if (pagination.pageSize) setLimit(pagination.pageSize);
          }}
        />
      </div>
      <AddModal
        is_modal_open={viewCreateModal}
        handleClose={() => setViewCreateModal(false)}
        onSubmit={async (data) => {
          try {
            await addVehicle(data);
            api["success"]({
              title: "Vehicle Added",
              description: "New Vehicle Added",
            });
            setViewCreateModal(false);
            fetchData();
          } catch (error) {
            console.trace(error);
            api["error"]({
              title: "Error Adding Vehicle",
              description: "A error occurred when adding new vehicle",
            });
          }
        }}
      />
      {editVehicleItem !== null ? (
        <EditModal
          is_modal_open={true}
          data={editVehicleItem}
          handleClose={() => setEditVehicleItem(null)}
          onSubmit={async (data: VehicleFormType) => {
            try {
              await updateVehicle(editVehicleItem.id, data);
              api["success"]({
                title: "Vehicle Added",
                description: "New Vehicle Added",
              });
              setEditVehicleItem(null);
              fetchData();
            } catch (error) {
              console.trace(error);
              api["error"]({
                title: "Error Adding Vehicle",
                description: "A error occurred when adding new vehicle",
              });
            }
          }}
        />
      ) : (
        <></>
      )}
      {deleteVehicleItem !== null ? (
        <DeleteModal
          id={deleteVehicleItem.id}
          is_modal_open={deleteVehicleItem !== null}
          onSubmit={() => {
            try {
              deleteVehicle(deleteVehicleItem.id);
              api["success"]({
                title: "Vehicle Deleted",
              });
              setDeleteVehicleItem(null);
              fetchData();
            } catch (error) {
              console.trace(error);
              api["error"]({
                title: "Error deleting Vehicle",
                description: "A error occurred when trying to delete vehicle",
              });
            }
          }}
          handleClose={() => setDeleteVehicleItem(null)}
        />
      ) : (
        <></>
      )}
    </>
  );
}
