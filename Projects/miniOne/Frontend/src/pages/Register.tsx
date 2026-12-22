import { useState, type FormEvent } from "react";
import useConnInfo from "../api/api";
import styles from "../styles";

const Register = () => {
  const { connResult, error, signupUser } = useConnInfo();

  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await signupUser({
      name: name ?? "",
      email: email ?? "",
      password: password ?? "",
    });
    console.log(result);
  }

  return (
    <form style={styles.formContainer} onSubmit={handleSignup}>
      <h1 style={styles.title}>Sign up</h1>

      <div style={styles.field}>
        <label htmlFor="name" style={styles.label}>
          Name
        </label>
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          name="name"
          id="name"
          placeholder="Enter name"
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label htmlFor="email" style={styles.label}>
          Email
        </label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          name="email"
          id="email"
          placeholder="Enter email"
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label htmlFor="password" style={styles.label}>
          Password
        </label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          name="password"
          id="password"
          placeholder="Enter password"
          style={styles.input}
        />
      </div>

      <button type="submit" style={styles.button}>
        Submit
      </button>
      <section>
        <h1>Connection info</h1>
        <p>{connResult?.message ?? "checking result..."}</p>
        <p>{error}</p>
      </section>
    </form>
  );
};

export default Register;
