import React from 'react'
import { useEffect, useRef } from "react";
import * as bootstrap from "bootstrap";

function JSPlugin() {
    useEffect(() => {
        const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
        popoverTriggerList.forEach(el => {new bootstrap.Popover(el)})
        }, [])
    return (
        <div>
            <button type="button"
                class="btn btn-secondary"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                title="Tooltip on top">
                Custom tooltip
            </button>
            <button type="button"
                class="btn btn-lg btn-danger"   
                data-bs-toggle="popover"
                data-bs-title="Popover title"
                data-bs-content="And here's some amazing content. It's very engaging. Right?">
                Click to toggle popover
            </button>

        </div>
    )
}

export default JSPlugin