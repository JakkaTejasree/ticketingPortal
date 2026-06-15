import React, { useState } from 'react';
import axios from 'axios';
import './CreateTicket.css';

const CreateTicket = () => {

    const [ticket, setTicket] = useState({
        title:'',
        description:'',
        category:'',
        priority:''
    });

    function handleChange(e){

        setTicket({
            ...ticket,
            [e.target.name]: e.target.value
        });
    }

    async function saveTicket(){

        try{

            await axios.post(
    "http://localhost:8002/ticket/create",
    ticket,
    {
        headers: {
            Token: localStorage.getItem("token")
        }
    }
);

            alert("Ticket Created Successfully");

            setTicket({
                title:'',
                description:'',
                category:'',
                priority:''
            });

        }catch(err){

            console.log(err);
            alert("Failed to create ticket");
        }
    }

    return (

        <div className='create-ticket-container'>

            <h2>Create Ticket</h2>

            <div className='ticket-form'>

                <input
                    type='text'
                    name='title'
                    placeholder='Enter Ticket Title'
                    value={ticket.title}
                    onChange={handleChange}
                />

                <textarea
                    name='description'
                    placeholder='Enter Ticket Description'
                    value={ticket.description}
                    onChange={handleChange}
                />

                <select
                    name='category'
                    value={ticket.category}
                    onChange={handleChange}
                >
                    <option value=''>Select Category</option>
                    <option value='Login Issue'>Login Issue</option>
                    <option value='Payment Issue'>Payment Issue</option>
                    <option value='Technical Error'>Technical Error</option>
                    <option value='Bug'>Bug</option>
                </select>

                <select
                    name='priority'
                    value={ticket.priority}
                    onChange={handleChange}
                >
                    <option value=''>Select Priority</option>
                    <option value='Low'>Low</option>
                    <option value='Medium'>Medium</option>
                    <option value='High'>High</option>
                </select>

                <button onClick={saveTicket}>
                    Submit Ticket
                </button>

            </div>

        </div>
    );
}

export default CreateTicket;