import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, reset, decrement,incrementByAmount } from '../Redux/slices/counterSlice'


function Counter() {
  const count = useSelector(state => state.counterReducer.count)
  console.log(count)
  const [amount,setAmount]=React.useState(0)
  const dispatch = useDispatch()
  return (
    <>
      <div className='bg-dark  container-fluid d-flex justify-content-center align-items-center' style={{ minHeight: "100vh" }}>
        <div className='d-flex  align-items-center flex-column border border-2 border-light text-light' style={{ width: "500px" }}>
          <h1 className='mt-5 text-center'>Counter</h1>
          <p className='fs-1'>{count}</p>

          <div className='d-flex justify-content-between gap-5 mb-5 '>
            <div className='btn btn-success' onClick={() => { dispatch(increment()) }}>+ Increment</div>
            <div className='btn btn-info' onClick={() => { dispatch(reset()) }}>Reset</div>
            <div className='btn btn-danger' onClick={() => { dispatch(decrement()) }}>- Decrement</div>
          </div>
          <div className='w-100 my-3 d-flex gap-2'>
            <input type="text" className='form-control w-75' onChange={(e)=>{setAmount(e.target.value)}} />
            <button className='btn btn-primary w-25'onClick={()=>{dispatch(incrementByAmount(amount))}}>ADD</button>

          </div>
        </div>
      </div>
    </>
  )
}

export default Counter
