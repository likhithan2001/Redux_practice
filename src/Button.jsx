import React from 'react'
import { addMoney } from './store.js'
import { useDispatch } from 'react-redux';

export default function Button() {
    const dispatch = useDispatch();
  return (
    <div>
    <button onClick={() => dispatch(addMoney(500))}>Add Money</button>
    </div>
  )
}
