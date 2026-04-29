import { useEffect, useRef, useState } from "react";
import { imgurl, callApi } from "./lib";
import "./App.css";

const App = () => {
  const [isSignin, setIsSignIn] = useState(true);

  const finput = useRef(null);

  const loginUsername = useRef(null);
  const loginPassword = useRef(null);

  const fullName = useRef(null);
  const mobile = useRef(null);
  const signupUsername = useRef(null);
  const signupPassword = useRef(null);
  const rePassword = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      finput.current?.focus();
    }, 0);
  }, [isSignin]);

  function switchWindow() {
    setIsSignIn((prev) => !prev);
  }

  function signin() {
    const data = {
      username: loginUsername.current.value.trim(),
      password: loginPassword.current.value.trim(),
    };

    if (!data.username || !data.password) {
      alert("Please enter username and password");
      return;
    }

    callApi("POST", "/login", data, responseHandler);
  }

  function signup() {
    if (signupPassword.current.value !== rePassword.current.value) {
      alert("Passwords do not match");
      return;
    }

    const data = {
      username: signupUsername.current.value.trim(),
      password: signupPassword.current.value.trim(),
      role: 1,
      pending_task: 0,
    };

    if (
      !fullName.current.value.trim() ||
      !mobile.current.value.trim() ||
      !data.username ||
      !data.password
    ) {
      alert("Please fill all fields");
      return;
    }

    callApi("POST", "/add_user", data, responseHandler);
  }

  function responseHandler(res) {
    alert(res.message);

    if (res.UserStatus === 1) {
      console.log("Login success:", res);
    }
  }

  return (
    <div className="app">
      <div className="container">
        <div className="container-header">
          <label>{isSignin ? "Login" : "Create Account"}</label>
          <img src={imgurl + "logo.png"} alt="logo" />
        </div>

        <div className="container-content">
          {isSignin ? (
            <>
              <label>Username*</label>
              <div className="input-group">
                <img src={imgurl + "user.png"} alt="user" />
                <input
                  type="text"
                  ref={(el) => {
                    finput.current = el;
                    loginUsername.current = el;
                  }}
                  placeholder="Enter username / email id"
                  autoComplete="off"
                />
              </div>

              <label>Password*</label>
              <div className="input-group">
                <img src={imgurl + "padlock.png"} alt="password" />
                <input
                  type="password"
                  ref={loginPassword}
                  placeholder="Enter password"
                  autoComplete="off"
                />
              </div>

              <p>
                Forgot <span>Password?</span>
              </p>

              <button onClick={signin}>Let's start</button>

              <label onClick={switchWindow}>
                Don't have an account? <span>Sign up</span>
              </label>
            </>
          ) : (
            <>
              <label>Full Name*</label>
              <div className="input-group">
                <img src={imgurl + "user.png"} alt="user" />
                <input
                  type="text"
                  ref={(el) => {
                    finput.current = el;
                    fullName.current = el;
                  }}
                  placeholder="Enter full name"
                  autoComplete="off"
                />
              </div>

              <label>Mobile Number*</label>
              <div className="input-group">
                <img src={imgurl + "user.png"} alt="mobile" />
                <input
                  type="text"
                  ref={mobile}
                  placeholder="Enter mobile number"
                  autoComplete="off"
                />
              </div>

              <label>Email Address / Username*</label>
              <div className="input-group">
                <img src={imgurl + "user.png"} alt="email" />
                <input
                  type="text"
                  ref={signupUsername}
                  placeholder="Enter email id"
                  autoComplete="off"
                />
              </div>

              <label>Password*</label>
              <div className="input-group">
                <img src={imgurl + "padlock.png"} alt="password" />
                <input
                  type="password"
                  ref={signupPassword}
                  placeholder="Enter password"
                  autoComplete="off"
                />
              </div>

              <label>Re-type Password*</label>
              <div className="input-group">
                <img src={imgurl + "padlock.png"} alt="password" />
                <input
                  type="password"
                  ref={rePassword}
                  placeholder="Re-type your password"
                  autoComplete="off"
                />
              </div>

              <button onClick={signup}>Register</button>

              <label onClick={switchWindow}>
                Already have an account? <span>Sign in</span>
              </label>
            </>
          )}
        </div>

        <div className="container-footer">
          Copyright @ 2026. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default App;