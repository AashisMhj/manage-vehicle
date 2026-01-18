import {  Form, Input, Modal } from "antd";
import { useState } from "react";
import type { VehicleFormType } from "../types";

export default function AddModal({is_modal_open, handleClose, onSubmit}:{is_modal_open:boolean, onSubmit: (data: VehicleFormType)=> void, handleClose: () => void}){
    const [vehicle_model, setVehicleModel] = useState('');
    const [vehicle_license_plate_number, setVehicleLicensePlateNumber] = useState('')

    return <Modal title="Create Vehicle" closable={{'aria-label': 'Custom Close Button'}} open={is_modal_open} onOk={() =>{
        onSubmit({vehicle_number_plate: vehicle_license_plate_number, model: vehicle_model})
    }}  onCancel={handleClose}>
        <Form.Item label="Vehicle Model" name="vehicle_model">
            <Input onChange={(e) => setVehicleModel(e.target.value)} />
        </Form.Item>
        <Form.Item label="License Plate Number" name="vehicle_license_plate_number">
            <Input onChange={(e) => setVehicleLicensePlateNumber(e.target.value)} />
        </Form.Item>

    </Modal>
}