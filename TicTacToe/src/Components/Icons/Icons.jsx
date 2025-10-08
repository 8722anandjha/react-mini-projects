import React from 'react'
import { FaPen, FaTimes } from 'react-icons/fa';
import { FaRegCircle} from "react-icons/fa6";
const Icons = ({name}) => {
    if(name == "circle"){
        return <FaRegCircle />
    }else if(name == "cross"){
        return <FaTimes />
    }else{
        return <FaPen/>
    }
  
}

export default Icons