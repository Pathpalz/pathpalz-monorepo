const Loader = () => {
  const loaderStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "transparent",
  };

  const spinnerStyle: React.CSSProperties = {
    width: "50px",
    height: "50px",
    border: "5px solid #3498db",
    borderTopColor: "transparent",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  };

  return (
    <div style={loaderStyle}>
      <div style={spinnerStyle} />
      <style>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
