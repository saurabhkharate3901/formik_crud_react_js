import React, { useEffect, useState } from 'react'
import { Formik, Form, Field, ErrorMessage, FieldArray, FastField } from 'formik';
import * as Yup from 'yup';
import TextError from '../error/TextError';
import axios from 'axios';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Button, Icon, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ControlPointIcon from '@mui/icons-material/ControlPoint';




function CreateForm() {

    const { id } = useParams()
    const location = useLocation()
    const navigate = useNavigate()


    const data = location.state?.data || {
        name: '',
        email: '',
        mobileNo: [''],
        social: {
            facebook: '',
            instagram: ''
        }
    };

    const initaialValue = {
        name: data.name,
        email: data.email,
        mobileNo: data.mobileNo,
        social: {
            facebook: data.social.facebook,
            instagram: data.social.instagram
        },
    };


    const onSubmit = values => {
        if (id) {
            axios.put(`http://localhost:3030/data/${id}`, values)
                .then(res => {
                    navigate('/')
                    console.log('Data updated successfully:', res.data);
                })
                .catch(err => {
                    console.error('Error updating data:', err);
                });
        } else {
            axios.post('http://localhost:3030/data', values)
                .then(res => {
                    navigate('/');
                    console.log('Data saved successfully:', res.data);
                }).catch(err => {
                    console.error('Error saving data:', err);
                })
        }
        //console.log("values",values)
    }

    const validationSchema = Yup.object({
        name: Yup.string().required('Required'),
        email: Yup.string().email("Invaild Email Format").required('Required'),
        mobileNo: Yup.array().of(
            Yup.string()
                .matches(/^[0-9]{10}$/, 'Must be exactly 10 digits')
                .required('Mobile number is required')
        ),
        social: Yup.object({
            facebook: Yup.string().required('Facebook Id is required'),
            instagram: Yup.string().required('Instagram Id is required'),
        }),
    })



    return (
        <Formik initialValues={initaialValue}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
        >
            {formik => {
                //console.log("values",formik.values)
                return (
                    <Form>
                        <div className='form-control'>
                            <label htmlFor='name'>Name</label>
                            <Field
                                type='text'
                                id='name'
                                name='name'
                            >
                            </Field>
                            <ErrorMessage name='name' component={TextError} />
                        </div>
                        <div className='form-control'>
                            <label htmlFor='email'>Email</label>
                            <Field
                                type='text'
                                id='email'
                                name='email'
                            >
                            </Field>
                            <ErrorMessage name='email' component={TextError} />
                        </div>

                        <div className='form-control'>
                            <label>List of phone numbers</label>
                            <FieldArray name='mobileNo' >
                                {fieldArrayProps => {
                                    const { push, remove, form } = fieldArrayProps
                                    const { values } = form
                                    const { mobileNo } = values
                                    // console.log('fieldArrayProps', fieldArrayProps)
                                    // console.log('Form errors', form.errors)
                                    return (
                                        <div style={{ display: 'flex' }}>
                                            {mobileNo.map((phNumber, index) => (
                                                <div key={index}>
                                                    <Field type='text' name={`mobileNo[${index}]`} />
                                                    {index > 0 && (
                                                        <DeleteIcon
                                                            onClick={() => remove(index)}>
                                                        </DeleteIcon>
                                                    )}
                                                </div>
                                            ))}
                                            <div>
                                                < ControlPointIcon
                                                    onClick={() => push('')}>
                                                </ControlPointIcon>
                                            </div>
                                        </div>
                                    )
                                }}
                            </FieldArray>
                            <ErrorMessage name='mobileNo' component={TextError} />
                        </div>

                        <div className='form-control'>
                            <label htmlFor='facebook'>Facebook Id</label>
                            <Field
                                type='text'
                                id='facebook'
                                name='social.facebook'
                            >
                            </Field>
                            <ErrorMessage name='social.facebook' component={TextError} />
                        </div>

                        <div className='form-control'>
                            <label htmlFor='instagram'>Instagram Id</label>
                            <Field
                                type='text'
                                id='instagram'
                                name='social.instagram'
                            >
                            </Field>
                            <ErrorMessage name='social.instagram' component={TextError} />
                        </div>


                        <Button
                            type="submit"
                            variant="contained"
                            color="success"
                            size="small"
                            disabled={!formik.isValid || formik.isSubmitting}
                            style={{ marginRight: "10px" }}
                        >
                            Submit
                        </Button>

                        <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            onClick={() => navigate('/')}
                        >
                            Back
                        </Button>
                    </Form>
                )
            }}

        </Formik>
    )
}

export default CreateForm
