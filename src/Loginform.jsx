import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Loginform() {
  const navigate = useNavigate();

  const [login, setLogin] = useState(true);

  const [register, setRegister] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmpassword: "",
  });

  const [userlogin, setUserlogin] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // INPUT HANDLERS
  const handlechange = (e) => {
    setRegister({ ...register, [e.target.name]: e.target.value });
  };

  const handleloginchange = (e) => {
    setUserlogin({ ...userlogin, [e.target.name]: e.target.value });
  };

  // REGISTER VALIDATION
  const validateRegister = () => {
    let newErrors = {};

    if (register.name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters";

    if (!/^\S+@\S+\.\S+$/.test(register.email))
      newErrors.email = "Enter a valid email";

    if (!/^[0-9]{10}$/.test(register.mobile))
      newErrors.mobile = "Mobile number must be 10 digits";

    if (register.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (register.password !== register.confirmpassword)
      newErrors.confirmpassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // LOGIN VALIDATION
  const validateLogin = () => {
    let newErrors = {};

    if (!/^\S+@\S+\.\S+$/.test(userlogin.email))
      newErrors.email = "Enter valid email";

    if (userlogin.password.trim() === "")
      newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // REGISTER
    if (!login) {
      if (!validateRegister()) return;

      try {
        const res = await fetch("http://localhost:8080/EmployeeController/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(register),
        });

        if (res.ok) {
          alert("Registration successful");
          setLogin(true);
          setRegister({
            name: "",
            email: "",
            mobile: "",
            password: "",
            confirmpassword: "",
          });
        } else {
          alert("Registration failed");
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    }

    // LOGIN
    else {
      if (!validateLogin()) return;

      try {
        const res = await fetch("http://localhost:8080/EmployeeController/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userlogin),
        });

        if (res.ok) {
          const data = await res.json();
          if (data) {
            alert("Login successful");
            navigate("/");
          } else {
            alert("Invalid email or password");
          }
        } else {
          alert("Login failed");
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="w-50 border border-success rounded-3 p-4 bg-info">
        <form onSubmit={handleSubmit}>
          <h2 className="text-center mb-4">
            {login ? "Login Form" : "Registration Form"}
          </h2>

          {!login && (
            <>
              <div className="mb-3">
                <label>Name</label>
                <input
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  name="name"
                  value={register.name}
                  onChange={handlechange}
                />
                <div className="invalid-feedback">{errors.name}</div>
              </div>

              <div className="mb-3">
                <label>Email</label>
                <input
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  name="email"
                  value={register.email}
                  onChange={handlechange}
                />
                <div className="invalid-feedback">{errors.email}</div>
              </div>

              <div className="mb-3">
                <label>Mobile</label>
                <input
                  className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
                  name="mobile"
                  value={register.mobile}
                  onChange={handlechange}
                />
                <div className="invalid-feedback">{errors.mobile}</div>
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  name="password"
                  value={register.password}
                  onChange={handlechange}
                />
                <div className="invalid-feedback">{errors.password}</div>
              </div>

              <div className="mb-3">
                <label>Confirm Password</label>
                <input
                  type="password"
                  className={`form-control ${
                    errors.confirmpassword ? "is-invalid" : ""
                  }`}
                  name="confirmpassword"
                  value={register.confirmpassword}
                  onChange={handlechange}
                />
                <div className="invalid-feedback">
                  {errors.confirmpassword}
                </div>
              </div>
            </>
          )}

          {login && (
            <>
              <div className="mb-3">
                <label>Email</label>
                <input
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  name="email"
                  value={userlogin.email}
                  onChange={handleloginchange}
                />
                <div className="invalid-feedback">{errors.email}</div>
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className={`form-control ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  name="password"
                  value={userlogin.password}
                  onChange={handleloginchange}
                />
                <div className="invalid-feedback">{errors.password}</div>
              </div>
            </>
          )}

          <div className="text-center mb-3">
            <button className="btn btn-success px-4">
              {login ? "Login" : "Register"}
            </button>
          </div>

          <p
            className="text-center text-primary"
            style={{ cursor: "pointer" }}
            onClick={() => {
              setLogin(!login);
              setErrors({});
            }}
          >
            {login
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </p>
        </form>
      </div>
    </div>
  );
}

export default Loginform;
