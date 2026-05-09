import React from 'react'

function Grid() {
  return (
    <div class="container text-center App px-5 py-3">
      <div class="row pt-5">
        <div class="col-2 box"></div>
        <div class="col-10">
          <div class="row flex justify-content-between">
            <div class="col-1 box offset-8"></div>
            <div class="col-1 box"></div>
            <div class="col-1 box"></div>
          </div>
        </div>
      </div>
      <div class="row py-5">
        <div class="col-12 main"></div>
      </div>
      
      <div class="row">
        <div class="col-6 block1"></div>
        <div class="col-6 block2"></div>
      </div>
    </div>
  )
}

export default Grid