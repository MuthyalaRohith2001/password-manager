import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const hide = useRef();
  const passwordRef = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [password, setPassword] = useState([]);

  const copyText = (text) => {
    toast("Copied to clipboard!", { theme: "light", transition: Bounce });
    navigator.clipboard.writeText(text);
  };

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    console.log(passwords);
    setPassword(passwords);
  }; //fetching data from database at the time of page rendering

  useEffect(() => {
    /*  let passwordLocal = localStorage.getItem("password");
    if (passwordLocal) {
      setPassword(JSON.parse(passwordLocal));
    }*/

    getPasswords();
  }, []);

  const showPassword = () => {
    if (hide.current.src.includes("icons/eye.png")) {
      hide.current.src = "icons/eyecross.png";
      passwordRef.current.type = "password";
    } else {
      hide.current.src = "icons/eye.png";
      passwordRef.current.type = "text";
    }
  };

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 0 &&
      form.password.length > 0
    ) {
      const newEntry = { ...form, id: uuidv4() };

      setPassword([...password, newEntry]);
      const response = await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEntry), // saving data in localstorage
      });
      // localStorage.setItem("password", JSON.stringify([...password, newEntry]));
      setForm({ site: "", username: "", password: "" });
      toast("Password saved successfully!", { theme: "dark" });
    } else {
      toast("Please fill all fields!", { theme: "dark" });
    }
  };

  const deletePassword = async (id) => {
    const yes = confirm("Do you want to delete the password?");
    if (yes) {
      const newPasswords = password.filter((item) => item.id !== id);
      setPassword(newPasswords);
      const response = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }), //deleting data in local storage
      });
      // localStorage.setItem("password", JSON.stringify(newPasswords));
      toast("Deleted!", { theme: "light" });
    }
  };

  const editPassword = async (id) => {
    const single = password.find((item) => item.id === id);
    setForm(single);
    setPassword(password.filter((item) => item.id !== id));
    const response = await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }), //deleting data in local storage
    });
  };

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
      <div className="mycontainer">
        <h1 className="text-amber-50 text-lg text-center font-bold">
          <span className="text-green-700">&lt;</span>
          <span className="text-black">Password</span>
          <span className="text-green-600">-</span>
          <span className="text-green-700">Manager/&gt;</span>
        </h1>
        <p className="text-green-700 text-lg text-center ">
          Your own password manager
        </p>
        <div className="text-black flex flex-col p-4 gap-3 items-center">
          <input
            value={form.site}
            className="rounded-full w-full border-2 border-green-600 text-black p-4 py-1"
            placeholder="Enter website URL"
            type="text"
            name="site"
            id="site"
            onChange={handleChange}
          ></input>
          <div className="flex w-full justify-between gap-6">
            <input
              value={form.username}
              className="rounded-full w-full border-2 border-green-600 text-black p-4 py-1"
              placeholder="Enter Username"
              type="text"
              name="username"
              id="username"
              onChange={handleChange}
            ></input>
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                className="rounded-full w-full border-2 border-green-600 text-black p-4 py-1"
                placeholder="Enter password"
                type="password"
                name="password"
                id="password"
                onChange={handleChange}
              ></input>
              <span
                className="absolute right-2.5 top-[9px] cursor-pointer"
                onClick={showPassword}
              >
                <img ref={hide} src="icons/eyecross.png" width={20}></img>
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center items-center bg-green-500 rounded-full w-fit px-3 py-1 hover:bg-green-300 border border-green-800 gap-2"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save
          </button>
        </div>
        <div className="table w-full ">
          <h2 className="font-bold ">Passwords</h2>
          {password.length === 0 && <div>Nothing to show</div>}
          {password.length != 0 && (
            <table className="w-full rounded-md">
              <thead className="bg-green-700">
                <tr className="w-32">
                  <th className="py-1 px-20">site</th>
                  <th className="py-1 px-20">Username</th>
                  <th className="py-1 px-20">password</th>
                  <th className="py-1 px-20">actions</th>
                </tr>
              </thead>
              <tbody>
                {password.map((items, index) => {
                  return (
                    <tr key={index} className="w-32 text-left bg-green-200">
                      <td>
                        <div
                          onClick={() => {
                            copyText(items.site);
                          }}
                          className="flex border justify-center items-center border-white px-10 py-2 cursor-pointer"
                        >
                          <a href={items.site} target="_blank">
                            {items.site}
                          </a>
                          <lord-icon
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                      </td>
                      <td>
                        <div
                          onClick={() => {
                            copyText(items.username);
                          }}
                          className="flex border justify-center items-center border-white px-10 py-2 cursor-pointer"
                        >
                          <p>{items.username}</p>
                          <lord-icon
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                      </td>
                      <td>
                        <div
                          onClick={() => {
                            copyText(items.password);
                          }}
                          className="flex border justify-center items-center border-white px-10 py-2 text-center cursor-pointer"
                        >
                          <p>{"*".repeat(items.password.length)}</p>
                          <lord-icon
                            src="https://cdn.lordicon.com/iykgtsbt.json"
                            trigger="hover"
                          ></lord-icon>
                        </div>
                      </td>
                      <td>
                        <div className="flex border justify-center items-center border-white px-10 py-2 text-center cursor-pointer">
                          <span>Delete</span>
                          <span
                            onClick={() => {
                              editPassword(items.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/gwlusjdu.json"
                              trigger="hover"
                            ></lord-icon>
                          </span>
                          <span
                            onClick={() => {
                              deletePassword(items.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/skkahier.json"
                              trigger="hover"
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
