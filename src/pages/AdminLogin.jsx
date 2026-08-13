import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Lock,
  User
} from "lucide-react";

import { motion } from "framer-motion";

import { useAuth } from "../context/AuthContext";


const AdminLogin = () => {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);


  const {
    login,
    isAuthenticated,
    loading
  } = useAuth();


  const navigate = useNavigate();


  // ==========================================
  // REDIRECT IF ALREADY LOGGED IN
  // ==========================================

  useEffect(() => {

    if (
      !loading &&
      isAuthenticated
    ) {

      navigate("/admin", {
        replace: true
      });
    }

  }, [
    isAuthenticated,
    loading,
    navigate
  ]);


  // ==========================================
  // LOGIN FORM
  // ==========================================

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");

    setIsSubmitting(true);


    try {

      await login(
        username.trim(),
        password
      );


      navigate("/admin", {
        replace: true
      });


    } catch (error) {

      console.error(
        "Login error:",
        error
      );


      if (
        error?.response?.status === 401
      ) {

        setError(
          "Invalid username or password."
        );

      } else if (
        error?.response?.status === 500
      ) {

        setError(
          error?.response?.data?.detail ||
          "Server configuration error."
        );

      } else {

        setError(
          error?.response?.data?.detail ||
          "Unable to login. Please try again."
        );
      }


    } finally {

      setIsSubmitting(false);
    }
  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (
      <div className="min-h-[80vh] flex items-center justify-center">

        <p className="text-textMuted">
          Checking authentication...
        </p>

      </div>
    );
  }


  // ==========================================
  // LOGIN PAGE
  // ==========================================

  return (

    <div className="min-h-[80vh] flex items-center justify-center px-4">

      <motion.div

        initial={{
          opacity: 0,
          y: 20
        }}

        animate={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 0.4
        }}

        className="
          glass-card
          p-8
          w-full
          max-w-md
        "
      >

        {/* HEADER */}

        <div className="text-center mb-8">

          <Lock
            className="
              w-12
              h-12
              text-primary
              mx-auto
              mb-4
            "
          />


          <h1
            className="
              text-2xl
              font-heading
              font-bold
              text-textMain
            "
          >
            Admin Access
          </h1>


          <p
            className="
              text-textMuted
              text-sm
              mt-2
            "
          >
            Sign in to manage your portfolio
          </p>

        </div>


        {/* ERROR */}

        {error && (

          <div
            className="
              bg-red-500/10
              border
              border-red-500/20
              text-red-400
              p-3
              rounded-lg
              text-sm
              mb-6
              text-center
            "
          >
            {error}
          </div>

        )}


        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* USERNAME */}

          <div>

            <label
              htmlFor="username"
              className="
                block
                text-sm
                font-medium
                text-textMuted
                mb-2
              "
            >
              Username
            </label>


            <div className="relative">

              <User
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-textMuted
                  w-5
                  h-5
                "
              />


              <input

                id="username"

                type="text"

                required

                autoComplete="username"

                value={username}

                onChange={(event) =>
                  setUsername(
                    event.target.value
                  )
                }

                className="
                  w-full
                  bg-surface/50
                  border
                  border-white/10
                  rounded-lg
                  pl-10
                  pr-4
                  py-3
                  text-textMain
                  focus:outline-none
                  focus:border-primary
                  focus:ring-1
                  focus:ring-primary
                  transition-colors
                "

                placeholder="Admin username"
              />

            </div>

          </div>


          {/* PASSWORD */}

          <div>

            <label
              htmlFor="password"
              className="
                block
                text-sm
                font-medium
                text-textMuted
                mb-2
              "
            >
              Password
            </label>


            <div className="relative">

              <Lock
                className="
                  absolute
                  left-3
                  top-1/2
                  -translate-y-1/2
                  text-textMuted
                  w-5
                  h-5
                "
              />


              <input

                id="password"

                type="password"

                required

                autoComplete="current-password"

                value={password}

                onChange={(event) =>
                  setPassword(
                    event.target.value
                  )
                }

                className="
                  w-full
                  bg-surface/50
                  border
                  border-white/10
                  rounded-lg
                  pl-10
                  pr-4
                  py-3
                  text-textMain
                  focus:outline-none
                  focus:border-primary
                  focus:ring-1
                  focus:ring-primary
                  transition-colors
                "

                placeholder="••••••••"
              />

            </div>

          </div>


          {/* LOGIN BUTTON */}

          <button

            type="submit"

            disabled={isSubmitting}

            className={`
              w-full
              py-3
              rounded-lg
              font-bold
              flex
              items-center
              justify-center
              transition-all

              ${
                isSubmitting
                  ? "bg-primary/50 cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
              }
            `}
          >

            {isSubmitting
              ? "Authenticating..."
              : "Login"
            }

          </button>

        </form>

      </motion.div>

    </div>
  );
};


export default AdminLogin;