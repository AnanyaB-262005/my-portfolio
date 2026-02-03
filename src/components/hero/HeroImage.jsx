
import profileImg from "../../assets/images/profile.jpeg";

export default function HeroImage() {
  return (
    <div
      style={{
        width: "390px",
        height: "440px",
        borderRadius: "50%",
        padding: "6px", // thickness of silver outline
        background: "linear-gradient(135deg, #032122, #d1d5db, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "0 0 25px rgba(255,255,255,0.7)"
      }}
    >
      <img
        src={profileImg}
        alt="profile"
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          objectFit: "cover", // 🔥 PERFECT FIT
          animation: "spin 8s linear infinite"
        }}
      />
    </div>
  );
}



