import { useEffect, useState } from "react";

interface ConnResult {
  success: boolean;
  message: string;
  user: {
    name: string;
    email: string;
  };
}

interface SignupData {
  name: string;
  email: string;
  password: string;
}

interface LoginUser {
  email: string;
  password: string;
}

function useConnInfo() {
  const [connResult, setConnResult] = useState<ConnResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/con");
        const result: ConnResult = await response.json();

        if (!response.ok) {
          throw new Error(result.message);
        }

        setConnResult(result);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    };

    fetchData();
  }, []);

  async function signupUser({ name, email, password }: SignupData) {
    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const result: ConnResult = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    return result;
  }

  async function signInUser({ email, password }: LoginUser):Promise<ConnResult> {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const result: ConnResult = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    return result;
  }

  return { connResult, error, signupUser, signInUser };
}

export default useConnInfo;
