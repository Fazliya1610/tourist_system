import React, { useEffect, useState } from "react";
import axios from "axios";

function PoliceDashboard() {

const [alerts, setAlerts] = useState([]);

useEffect(() => {

fetchAlerts();

}, []);


const fetchAlerts = async () => {

const res = await axios.get(
"http://localhost:5000/api/alerts/all"
);

setAlerts(res.data);

};


return (

<div>

<h2>Police Dashboard</h2>

<h3>Active SOS Alerts</h3>

{

alerts.map(alert => (

<div key={alert._id}>

<p>Trip: {alert.tripId}</p>

<p>Location: {alert.latitude}, {alert.longitude}</p>

</div>

))

}

</div>

);

}

export default PoliceDashboard;
