import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
import Text from '../components/Text'
import ThemeContext from '../contexts/ThemeContext'

function PropsState() {
    const [count, setCount] = useState(0)

    const handleClick = () => {
        setCount(count + 1)
    }


    return (
        <div>
            <ThemeContext.Provider value="dark">
                <Button onClick={handleClick}>Click me</Button>
                <Text text={count} name="Be Keem" />
            </ThemeContext.Provider>
        </div>
    )
}

export default PropsState