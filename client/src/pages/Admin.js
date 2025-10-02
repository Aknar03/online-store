import React from 'react'
import { Button, Container } from 'react-bootstrap'
import CreateType from '../components/modals/CreateType'
import CreateBrand from '../components/modals/CreateBrand'
import CreateDevice from '../components/modals/CreateDevice'

const Admin = () => {
    const [typeVisible, setTypeVisible] = React.useState(false)
    const [brandVisible, setBrandVisible] = React.useState(false)
    const [deviceVisible, setDeviceVisible] = React.useState(false)

    return (
        <Container className='d-flex flex-column'>
            <Button variant='outline-dark' className='mt-4 p-2' onClick={() => setTypeVisible(true)}>
                Add Type
            </Button>
            <Button variant='outline-dark' className='mt-4 p-2' onClick={() => setBrandVisible(true)}>
                Add Brand
            </Button>
            <Button variant='outline-dark' className='mt-4 p-2' onClick={() => setDeviceVisible(true)}>
                Add Device
            </Button>
            <CreateType show={typeVisible} onHide={() => setTypeVisible(!typeVisible)} />
            <CreateBrand show={brandVisible} onHide={() => setBrandVisible(!brandVisible)} />
            <CreateDevice show={deviceVisible} onHide={() => setDeviceVisible(!deviceVisible)} />
        </Container>
    )
}

export default Admin