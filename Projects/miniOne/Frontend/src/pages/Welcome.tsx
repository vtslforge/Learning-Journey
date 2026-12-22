
import { Link, useLocation } from "react-router";
import styles from "../styles";

interface User {
  name: string;
  email: string;
}

const Welcome = () => {
  const location = useLocation();
  const user = location.state as User | null;

  return (
    <main style={styles.container}>
      <div style={styles.formContainer}>
        <h1 style={styles.title}>
          Welcome {user?.name ?? "User"}!
        </h1>

        <p style={styles.text}>You are logged in.</p>

        <p>{user?.email}</p>

        <Link to="/" style={styles.buttonLink}>
          Back to login
        </Link>
      </div>
    </main>
  );
};

export default Welcome;
