import React, { useEffect, useState } from 'react';
import './Home.css';
import { apibaseurl, callApi, imgurl } from '../lib';

import ProgressBar from './ProgressBar';
import Profile from './Profile';
import UserManager from './UserManager';

import CreateTicket from './CreateTicket';
import AllTickets from './AllTickets';
import Dashboard from './Dashboard';
import MyTickets from './MyTickets';
import AssignedTickets from './AssignedTickets';
import Reports from './Reports';
import SmartSearch from './SmartSearch';
import TicketHistory from './TicketHistory';

const Home = () => {
    const [fullname, setFullname] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [menuList, setMenuList] = useState([]);
    const [activeComponent, setActiveComponent] = useState(<Dashboard />);
    const [activeMenu, setActiveMenu] = useState("");
    useEffect(() => {
        const storedtoken = localStorage.getItem("token");
        if (!storedtoken) {
            logout();
        }
        else {
            setIsProgress(true);
            callApi(
                "GET",
                apibaseurl + "/authservice/uinfo",
                null,
                null,
                loadUinfo,
                storedtoken
            );
        }
    }, []);
    function loadUinfo(res) {
        setIsProgress(false);
        if (res.code !== 200)
            return;
        setFullname(res.fullname);
        setMenuList(res.menulist);
    }
    function logout() {
        localStorage.clear();
        window.location.replace("/");
    }
    function loadModule(menuName) {

    setIsProgress(true);
    setActiveMenu(menuName);

    let component = null;

    switch (menuName.toLowerCase()) {

        case "dashboard":
            component = <Dashboard />;
            break;

        case "task manager":
            component = <CreateTicket />;
            break;

        case "my profile":
            component = <Profile logout={logout} />;
            break;

        case "tickets":
        case "all tickets":
            component = <AllTickets />;
            break;

        case "reports":
            component = <Reports />;
            break;

        case "smart search":
            component = <SmartSearch />;
            break;

        case "ticket history":
            component = <TicketHistory />;
            break;

        case "my tickets":
            component = <MyTickets />;
            break;

        case "assigned tickets":
            component = <AssignedTickets />;
            break;

        case "user manager":
            component = <UserManager logout={logout} />;
            break;

        default:
            component = <Dashboard />;
    }

    setActiveComponent(component);
    setIsProgress(false);
}
    return (
        <div className='home'>
            <div className='home-header'>
                <img src="/logo.png" alt='' />
                <div className='info'>
                    {fullname}
                    <img
                        src="/shutdown.png"
                        alt=''
                        onClick={() => logout()}
                    />
                </div>
            </div>
            <div className='home-workspace'>
                <div className='home-menus'>
                    <ul>
                        {menuList.map((m) => (
                            <li
                                key={m.mid}
                                className={activeMenu === m.menu ? 'active' : ''}
                                onClick={() => loadModule(m.menu)}
                            >
                                <img
                                    src={imgurl + m.icon}
                                    alt=''
                                />
                                {m.menu}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='home-content'>
                    {activeComponent}
                </div>
            </div>
            <div className='home-footer'>
                Copyright @ 2026. All rights reserved.
            </div>
            <ProgressBar isProgress={isProgress} />
        </div>
    );
}

export default Home;