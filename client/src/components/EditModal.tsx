import {  Form, Input, Modal } from "antd";
import { useState } from "react";
import type { VehicleFormType, VehicleType } from "../types";

export default function EditModal({data, is_modal_open, handleClose, onSubmit}:{data:VehicleType, is_modal_open:boolean, onSubmit: (data: VehicleFormType)=> void, handleClose: () => void}){
    const [vehicle_model, setVehicleModel] = useState(data.model);
    const [vehicle_plate_number, setVehicleLicensePlateNumber] = useState(data.vehicle_number_plate)

    return <Modal title="Edit Vehicle" closable={{'aria-label': 'Custom Close Button'}} open={is_modal_open} onOk={() =>{
        onSubmit({vehicle_number_plate: vehicle_plate_number, model: vehicle_model})
    }}  onCancel={handleClose}>
        <Form.Item label="Vehicle Id" name="vehicle_id">
            <Input disabled defaultValue='1' />
        </Form.Item>
        <Form.Item label="Vehicle Model" name="vehicle_model">
            <Input defaultValue={data.model} value={vehicle_model} onChange={(e) => setVehicleModel(e.target.value)} />
        </Form.Item>
        <Form.Item label="License Plate Number" name="vehicle_plate_number">
            <Input defaultValue={data.vehicle_number_plate} value={vehicle_plate_number} onChange={(e) => setVehicleLicensePlateNumber(e.target.value)} />
        </Form.Item>

    </Modal>
}