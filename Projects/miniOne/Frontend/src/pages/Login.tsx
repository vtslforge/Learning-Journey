import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import styles from "../styles";
import useConnInfo from "../api/api";

const Login = () => {
  const navigate = useNavigate();
  const { signInUser } = useConnInfo();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const authLogin = await signInUser({
        email,
        password,
      });

      if (authLogin.success) {
        navigate("/welcome", {
          state: {
            name: authLogin.user.name,
            email: authLogin.user.email,
          },
        });
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  }

  return (
    <form style={styles.formContainer} onSubmit={handleLogin}>
      <h1 style={styles.title}>Log in</h1>

      <div style={styles.field}>
        <label htmlFor="login-email" style={styles.label}>
          Email
        </label>

        <input
          type="email"
          name="email"
          id="login-email"
          placeholder="Enter email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div style={styles.field}>
        <label htmlFor="login-password" style={styles.label}>
          Password
        </label>

        <input
          type="password"
          name="password"
          id="login-password"
          placeholder="Enter password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" style={styles.button}>
        Submit
      </button>
    </form>
  );
};

export default Login;
