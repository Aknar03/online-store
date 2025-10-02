import { observer } from 'mobx-react-lite'
import React from 'react'
import { Context } from '..'
import { Pagination } from 'react-bootstrap'

const Pages = observer(() => {
    const { device } = React.useContext(Context)
    const pagesCount = Math.ceil(device.totalCount / device.limit)
    const pages = []
    for (let i = 0; i < pagesCount; i++) {
        pages.push(i + 1)
    }
    return (
        <Pagination className='mt-3'>
            {pages.map(page => (
                <Pagination.Item
                    key={page}
                    active={device.page === page}
                    onClick={() => device.setPage(page)}
                >
                    {page}
                </Pagination.Item>
            ))}
        </Pagination>
    )
})

export default Pages