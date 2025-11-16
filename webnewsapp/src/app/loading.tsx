"use client"

export default function Loading() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.materialSpinner}></div>

      <style jsx>{`
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  materialSpinner: {
    width: "48px",
    height: "48px",
    border: "5px solid #eee",
    borderTop: "5px solid #2196F3",
    borderRadius: "50%",
    animation: "rotate 1s ease-in-out infinite",
  },
};
