import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import { callApi, apibaseurl } from '../lib';

const Dashboard = () => {

    const [stats, setStats] = useState({
        total: 0,
        open: 0,
        progress: 0,
        closed: 0
    });

    useEffect(() => {
        callApi(
            "GET",
            apibaseurl + "/tickets/dashboard",
            null,
            null,
            dashboardResponse
        );
    }, []);

    function dashboardResponse(res){
        if(res.code === 200){
            setStats(res.data);
        }
    }

    return (
        <div className='dashboard'>
            <h1>Dashboard</h1>

            <div className='dashboard-cards'>

                <div className='card'>
                    <h2>Total Tickets</h2>
                    <p>{stats.total}</p>
                </div>

                <div className='card'>
                    <h2>Open Tickets</h2>
                    <p>{stats.open}</p>
                </div>

                <div className='card'>
                    <h2>In Progress</h2>
                    <p>{stats.progress}</p>
                </div>

                <div className='card'>
                    <h2>Closed Tickets</h2>
                    <p>{stats.closed}</p>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;