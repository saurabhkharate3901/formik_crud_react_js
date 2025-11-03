import axios from 'axios';
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Delete() {

    const {id} = useParams();
    const navigate = useNavigate();

    const handleClick = () => {
        axios.delete(`http://localhost:3030/data/${id}`)
        .then(e=>{
          navigate('/')
        }).catch(err=>{
          console.log(err)
        })
    }
  return (
    <div>
                <h1>Do you want to delete Record</h1>
                <div>
                    <button onClick={handleClick}>Delete</button>
                    <button onClick={() => navigate("/")}>Cancel</button>
                </div>
            </div>
  )
}

export default Delete
