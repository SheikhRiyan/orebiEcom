import React from 'react'
import Container from '../Container'
import Product from './Product'

const NewArrival = () => {
  return (
    <>
    <div className="">
        <Container>
            <h3 className='pb-4'>New Arrival</h3>
            <Product/>
        </Container>
    </div>
    </>
  )
}

export default NewArrival