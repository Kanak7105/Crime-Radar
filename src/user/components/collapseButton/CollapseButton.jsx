import { Button } from '@mui/material';
import React, { useState } from 'react'

const CollapseButton = () => {

    const [ isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidrbar= () => {
    setIsCollapsed(!isCollapsed);
    console.log(isCollapsed);
  }
  return (
    <div>
        <Button variant='contained' label='collapse' onClick ={toggleSidrbar} className='butt1'
            sx={{borderRadius: 16, backgroundColor:'#4318ff'}}>{isCollapsed ? '>' : '<'}
        </Button>
    </div>
  )
}

export default CollapseButton