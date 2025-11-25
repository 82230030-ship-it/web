
import React, { useState, useContext } from "react";
import { HealthContext } from "../context/HealthContext";

function Dashboard() {
  const [activities, setActivities] = useState([]);

  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  
  const { activityCount, setActivityCount } = useContext(HealthContext);

  const handleAdd = () => {
    if (type.trim() === "" || date.trim() === "" || duration.trim() === "") {
      alert("Please fill activity type, date and duration.");
      return;
    }

    const newActivity = {
      id: Date.now(),
      type: type,
      date: date,
      duration: Number(duration),
      notes: notes,
    };

    
    const updatedActivities = [...activities, newActivity];
    setActivities(updatedActivities);

    
    setActivityCount(updatedActivities.length);

    
    setType("");
    setDate("");
    setDuration("");
    setNotes("");
  };

  const handleRemove = (id) => {
    const updatedActivities = activities.filter((act) => act.id !== id);
    setActivities(updatedActivities);

    
    setActivityCount(updatedActivities.length);
  };

  return (
    <div className="page-shell">
      <h2>HealthTrack Dashboard</h2>
      <p>Log your daily wellness activities.</p>

      
      <p>Total activities: {activityCount}</p>

      <div style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
        <input
          type="text"
          value={type}
          onChange={(e) => setType(e.target.value)}
          placeholder="Activity type (e.g. Walking, Gym)"
        />
        <br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Date"
        />
        <br />

        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Duration in minutes"
        />
        <br />

        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes (optional)"
        />
        <br />

        <button onClick={handleAdd}>Add Activity</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Date</th>
            <th>Duration (min)</th>
            <th>Notes</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {activities.map((act) => (
            <tr key={act.id}>
              <td>{act.type}</td>
              <td>{act.date}</td>
              <td>{act.duration}</td>
              <td>{act.notes}</td>
              <td>
                <button onClick={() => handleRemove(act.id)}>Remove</button>
              </td>
            </tr>
          ))}

          {activities.length === 0 && (
            <tr>
              <td colSpan="5">No activities yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
