import React from 'react'
import { Button, Dropdown, Form, Modal } from 'react-bootstrap'
import { Context } from '../../index'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { createDevice, fetchBrands, fetchTypes } from '../../http/deviceApi'

const CreateDevice = observer(({ show, onHide }) => {
    const { device } = React.useContext(Context)
    const [name, setName] = React.useState('')
    const [price, setPrice] = React.useState(0)
    const [file, setFile] = React.useState(null)
    const [info, setInfo] = React.useState([])

    useEffect(() => {
        fetchTypes().then(data => device.setTypes(data))
        fetchBrands().then(data => device.setBrands(data))
    }, [device])

    const addInfo = () => {
        setInfo([...info, { title: '', description: '', number: Date.now() }])
    }

    const deleteInfo = (number) => {
        setInfo(info.filter(i => i.number !== number))
    }

    const changeInfo = (key, value, number) => {
        setInfo(info.map(i => i.number === number ? { ...i, [key]: value } : i))
    }

    const selectFile = e => {
        setFile(e.target.files[0])
    }

    const addDevice = () => {
        if (!name.trim()) {
            alert("Введите название устройства")
            return
        }
        if (!price || Number(price) <= 0) {
            alert("Введите корректную цену")
            return
        }
        if (!file) {
            alert("Загрузите изображение")
            return
        }
        if (!device.selectedBrand.id) {
            alert("Выберите бренд")
            return
        }
        if (!device.selectedType.id) {
            alert("Выберите тип")
            return
        }
        const formData = new FormData()
        formData.append('name', name)
        formData.append('price', `${price}`)
        formData.append('img', file)
        formData.append('brandId', device.selectedBrand.id)
        formData.append('typeId', device.selectedType.id)
        formData.append('info', JSON.stringify(info))
        createDevice(formData).then(data => onHide())
    }

    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Add new device
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Dropdown className='mt-2 mb-2'>
                        <Dropdown.Toggle>{device.selectedType.name || "Select type"}</Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.types.map(type =>
                                <Dropdown.Item
                                    onClick={() => device.setSelectedType(type)}
                                    key={type.id}
                                >
                                    {type.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    <Dropdown className='mt-2 mb-2'>
                        <Dropdown.Toggle>{device.selectedBrand.name || "Select brand"}</Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.brands.map(brand =>
                                <Dropdown.Item
                                    onClick={() => device.setSelectedBrand(brand)}
                                    key={brand.id}
                                >
                                    {brand.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    <Form.Control
                        value={name}
                        className='mt-3'
                        placeholder="Enter device name..."
                        onChange={e => setName(e.target.value)}
                    />
                    <Form.Control
                        value={price}
                        className='mt-3'
                        placeholder="Enter device price..."
                        onChange={e => setPrice(e.target.value ?? Number(e.target.value))}
                        onKeyDown={(e) => {
                            if (["e", "E", "+", "-"].includes(e.key)) {
                                e.preventDefault();
                            }
                        }}
                        type="number"
                    />
                    <Form.Control
                        className='mt-3'
                        placeholder="Enter device image..."
                        type="file"
                        onChange={selectFile}
                    />
                    <hr />
                    <Button
                        onClick={addInfo}
                        variant='outline-dark'
                    >
                        Add new property
                    </Button>
                    {info.map(i =>
                        <Form className='d-flex mt-3' key={i.number}>
                            <Form.Control
                                value={i.title}
                                onChange={e => changeInfo('title', e.target.value, i.number)}
                                placeholder="Enter property name..."
                            />
                            <Form.Control
                                value={i.description}
                                onChange={e => changeInfo('description', e.target.value, i.number)}
                                placeholder="Enter property description..."
                                className='mx-2'
                            />
                            <Button
                                onClick={() => deleteInfo(i.number)}
                                variant='outline-danger'
                            >
                                Delete
                            </Button>
                        </Form>
                    )}
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant='outline-danger' onClick={onHide}>Close</Button>
                <Button variant='outline-success' onClick={addDevice}>Add</Button>
            </Modal.Footer>
        </Modal>
    )
})

export default CreateDevice