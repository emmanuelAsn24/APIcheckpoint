import { useEffect, useState } from "react";

const UserList = (props) => {
  const [listOfUsers, setlistOfUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setlistOfUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff7ed 0%, #fef3c7 50%, #fef9c3 100%)",
      padding: "48px 16px",
    },
    title: {
      fontSize: "3rem",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "16px",
      background: "linear-gradient(to right, #ea580c, #d97706)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      animation: "fadeIn 1s ease-out",
    },
    subtitle: {
      textAlign: "center",
      color: "#4b5563",
      marginBottom: "48px",
      fontSize: "1.125rem",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "24px",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    card: {
      position: "relative",
      background: "white",
      borderRadius: "16px",
      padding: "24px",
      paddingTop: "32px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      overflow: "hidden",
    },
    cardHover: {
      transform: "translateY(-8px)",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    },
    topBar: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "4px",
      background: "linear-gradient(to right, #fb923c, #fbbf24, #fde047)",
      transform: "scaleX(0)",
      transformOrigin: "left",
      transition: "transform 0.5s ease",
    },
    topBarHover: {
      transform: "scaleX(1)",
    },
    badge: {
      position: "absolute",
      top: "16px",
      right: "16px",
      width: "40px",
      height: "40px",
      background: "linear-gradient(135deg, #fb923c, #f59e0b)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      fontWeight: "bold",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.3s ease",
    },
    badgeHover: {
      transform: "rotate(12deg)",
    },
    avatar: {
      width: "80px",
      height: "80px",
      margin: "0 auto 16px",
      background: "linear-gradient(135deg, #fed7aa, #fde68a)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "transform 0.3s ease",
    },
    avatarHover: {
      transform: "scale(1.1)",
    },
    avatarIcon: {
      width: "40px",
      height: "40px",
      color: "#ea580c",
    },
    name: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#1f2937",
      textAlign: "center",
      marginBottom: "16px",
      transition: "color 0.3s ease",
    },
    nameHover: {
      color: "#ea580c",
    },
    infoBox: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "12px",
      transition: "background-color 0.3s ease",
    },
    emailBox: {
      backgroundColor: "#fff7ed",
    },
    emailBoxHover: {
      backgroundColor: "#ffedd5",
    },
    cityBox: {
      backgroundColor: "#fef3c7",
    },
    cityBoxHover: {
      backgroundColor: "#fde68a",
    },
    icon: {
      width: "20px",
      height: "20px",
      flexShrink: 0,
    },
    infoText: {
      fontSize: "0.875rem",
      color: "#374151",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    },
    button: {
      width: "100%",
      padding: "8px 0",
      background: "linear-gradient(to right, #fb923c, #fbbf24)",
      color: "white",
      fontWeight: "600",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      marginTop: "16px",
      opacity: 0,
      transform: "translateY(8px)",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      opacity: 1,
      transform: "translateY(0)",
      background: "linear-gradient(to right, #f97316, #f59e0b)",
    },
    loader: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff7ed 0%, #fef3c7 50%, #fef9c3 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "12px",
    },
    spinner: {
      width: "64px",
      height: "64px",
      border: "4px solid #fb923c",
      borderTopColor: "transparent",
      borderRadius: "50%",
      animation: "spin 1s linear infinite",
    },
    loadingText: {
      color: "#ea580c",
      fontWeight: "500",
    },
  };

  const [hoveredCard, setHoveredCard] = useState(null);

  if (loading) {
    return (
      <div style={styles.loader}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Chargement...</p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      
      <h1 style={styles.title}>Notre Équipe</h1>
      <p style={styles.subtitle}>Découvrez les membres de notre communauté</p>

      <div style={styles.grid}>
        {listOfUsers.map((user, index) => {
          const isHovered = hoveredCard === user.id;
          return (
            <div
              key={user.id}
              style={{
                ...styles.card,
                ...(isHovered ? styles.cardHover : {}),
                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
              }}
              onMouseEnter={() => setHoveredCard(user.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Barre du haut */}
              <div style={{...styles.topBar, ...(isHovered ? styles.topBarHover : {})}}></div>
              
              {/* Badge numéro */}
              <div style={{...styles.badge, ...(isHovered ? styles.badgeHover : {})}}>
                {user.id}
              </div>

              {/* Avatar */}
              <div style={{...styles.avatar, ...(isHovered ? styles.avatarHover : {})}}>
                <svg style={styles.avatarIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>

              {/* Nom */}
              <h3 style={{...styles.name, ...(isHovered ? styles.nameHover : {})}}>
                {user.name}
              </h3>

              {/* Email */}
              <div style={{...styles.infoBox, ...styles.emailBox, ...(isHovered ? styles.emailBoxHover : {})}}>
                <svg style={{...styles.icon, color: "#f97316"}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <p style={styles.infoText}>{user.email}</p>
              </div>

              {/* Ville */}
              <div style={{...styles.infoBox, ...styles.cityBox, ...(isHovered ? styles.cityBoxHover : {})}}>
                <svg style={{...styles.icon, color: "#f59e0b"}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p style={styles.infoText}>{user.address.city}</p>
              </div>

              {/* Bouton */}
              <button style={{...styles.button, ...(isHovered ? styles.buttonHover : {})}}>
                Voir le profil
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserList;