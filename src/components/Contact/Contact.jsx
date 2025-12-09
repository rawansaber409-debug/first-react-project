import React from 'react'
import SectionTitle from '../SectionTitle/SectionTitle'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

export default function Contact() {
    return (
        <div className='contact-section '>
            <div className='pb-3'>
                <SectionTitle title="conatct section" />

            </div>
            
            <div className="container p-5 me-4">
                <Form>
                    <Form.Group className="mb-3 pb-3" controlId="formUsername">
                        <Form.Control type="text" placeholder="Username" />
                    </Form.Group>

                    <Form.Group className="mb-3 pb-3" controlId="formPassword">
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>

                    <Form.Group className="mb-3 pb-3" controlId="formEmail">
                        <Form.Control type="email" placeholder="Email" />
                    </Form.Group>

                    <Form.Group className="mb-3 pb-3" controlId="formAge">
                        <Form.Control type="number" placeholder="User Age" />
                    </Form.Group>
                    <div className="text-start ">
                         <Button className='button' variant="primary" type="submit">
                        Send Message
                    </Button>
                    </div>

                   

                </Form>
            </div>


        </div >
    )
}
