import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");

  // handle signup
  async function signup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const response = await signupRequest();
      console.log("User created:", response);
    } catch (error) {
      console.error("Signup error:", error);
    }
  }

  // handle post request
  async function signupRequest() {
    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password, age: Number(age) }),
    });

    if (!response.ok) {
      throw new Error(`Signup failed: ${response.status}`);
    }

    return response.json();
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4 py-10">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-8 shadow-2xl shadow-black/40">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Create account</h1>
          <p className="mt-2 text-sm text-slate-400">
            Join us and start your journey
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={signup}>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.currentTarget.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              type="text"
              name="username"
              placeholder="Enter your username"
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.currentTarget.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              type="password"
              name="password"
              placeholder="At least 8 characters"
              minLength={8}
              required
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
            Age
            <input
              value={age}
              onChange={(event) => setAge(event.currentTarget.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              type="number"
              name="age"
              placeholder="Enter your age"
              min={1}
              required
            />
          </label>

          <button
            type="submit"
            className="mt-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98]"
          >
            Create account
          </button>
        </form>
      </section>
    </main>
  );
};

export default App;
