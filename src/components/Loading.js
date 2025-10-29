import React, { Component } from 'react'

import Spinner from './Spinner.gif'; 

class Loading extends Component {
  render() {
    return (
      <div className='text-center'>
        <img src={Spinner} alt="spinner" />
      </div>
    )
  }
}

export default Loading
