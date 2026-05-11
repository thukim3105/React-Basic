import React from 'react'
import Context from './Context' 

function Text(props) {
  return (
    <div>
      <div>Demo Props: {props.text}</div>
      <div>Another demo Props: {props.name}</div>
      <Context />
    </div>
  )
}

export default Text