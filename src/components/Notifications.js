function Notifications() {
  const notifications = 3;

  return (
    <div className="bloc">
      {notifications > 0 && (
        <p className="notif">
          Vous avez {notifications} notification{notifications > 1 ? 's' : ''}.
        </p>
      )}
    </div>
  );
}

export default Notifications;