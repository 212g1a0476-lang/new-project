import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await API.get("/tasks");
      setTasks(res.data);
    };
    fetchTasks();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="p-4">
        <h1 className="text-2xl mb-4">Tasks</h1>
        {tasks.map((task) => (
          <div key={task._id} className="border p-2 mb-2">{task.title}</div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
