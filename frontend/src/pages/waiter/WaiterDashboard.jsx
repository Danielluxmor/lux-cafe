
import "./WaiterDashboard.css";

function WaiterDashboard() {
  const stats = [
    {
      title: "Total Tables",
      count: 12,
      icon: "🪑",
      color: "brown"
    },
    {
      title: "Available Tables",
      count: 5,
      icon: "✅",
      color: "green"
    },
    {
      title: "Occupied Tables",
      count: 7,
      icon: "👥",
      color: "orange"
    },
    {
      title: "Active Orders",
      count: 8,
      icon: "🍽️",
      color: "blue"
    }
  ];

  return (
    <div className="waiter-dashboard">

      <div className="dashboard-welcome">
        <h2>Welcome to Lux Cafe!</h2>
        <p>Here's your service overview for today.</p>
      </div>

      <div className="waiter-stats">

        {stats.map((item, index) => (
          <div className="waiter-stat-card" key={index}>

            <div className="stat-info">
              <p>{item.title}</p>
              <h2>{item.count}</h2>
            </div>

            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>

          </div>
        ))}

      </div>

      <div className="waiter-activity">
        <h3>Quick Overview</h3>
        <p>
          Manage tables, take customer orders,
          and track your active orders from here.
        </p>
      </div>

    </div>
  );
}

export default WaiterDashboard;
