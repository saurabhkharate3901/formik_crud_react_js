import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@mui/material';


export default function CreateTable() {
  const [data, setData] = useState([]);
  const navigate = useNavigate()
  const { id } = useParams()

 
  const addForm = () => {
    navigate("/update")
  }

  const deleteRecord = (recId) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this record?");
    if (isConfirmed) {
      axios.delete(`http://localhost:3030/data/${recId}`)
        .then(e => {
          setData(prevData => prevData.filter(item => item.id !== recId));
        }).catch(err => {
          console.log(err)
        })
    }
  }

  useEffect(() => {
    axios.get('http://localhost:3030/data')
      .then(res => {
        setData(res.data)
      }).catch(err => {
        console.log('Error', err)
      })
  }, [id])

  return (

    <>
    <div  style={{ display: 'flex', justifyContent: "space-between", alignItems:'center' }}>
      <h1>Table Information</h1>
        <Button
          variant="contained"
          onClick={addForm}
          size="medium"
        >
          Add
        </Button>
      </div>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Email</TableCell>
              <TableCell align="right">Mobile No</TableCell>
              <TableCell align="right">Facebook</TableCell>
              <TableCell align="right">Instagram</TableCell>
              <TableCell align="right">Update/Delete</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row) => (
              <TableRow
                key={row.id}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.id}
                </TableCell>
                <TableCell align="right">{row.name}</TableCell>
                <TableCell align="right">{row.email}</TableCell>
                <TableCell align="right">{row.mobileNo}</TableCell>
                <TableCell align="right">{row.social.facebook}</TableCell>
                <TableCell align="right">{row.social.instagram}</TableCell>
                <TableCell align="right">
                  <Button variant="contained"
                    color="success"
                    size="small"
                    onClick={() => { navigate(`/update/${row.id}`, { state: { data: row } }) }}
                    style={{marginRight:"10px"}}
                  >
                    Update
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => deleteRecord(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
