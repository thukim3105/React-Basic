import React from 'react'

function Carousel() {
    return (
        <div id="carouselExample" class="carousel slide d-block w-50 mx-auto" data-bs-ride="carousel">
            <div class="carousel-inner">
                <div class="carousel-item active">
                    <img src="/imgs/aubrieta.jpg" class="d-block w-100 " alt="aubrieta"/>
                </div>
                <div class="carousel-item">
                    <img src="/imgs/daisy.jpg" class="d-block w-100" alt="daisy"/>
                </div>
                <div class="carousel-item">
                    <img src="/imgs/hydrangea.jpg" class="d-block w-100" alt="hydrangea"/>
                </div>
            </div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    )
}

export default Carousel