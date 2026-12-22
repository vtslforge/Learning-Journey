import { Outlet } from "react-router";
import styles from "../styles";

const AuthLayout = () => {
  return (
    <main style={styles.container}>
      <div style={styles.formsRow}>
        <Outlet />
      </div>
    </main>
  );
};

export default AuthLayout;
