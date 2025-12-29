import React, { useEffect, useState } from "react";

const App = () => {
  const [head, setHead] = useState("");
  const [des, setDes] = useState("");
  const [task, setTask] = useState(() => {
    const savedTask = localStorage.getItem("task");
    return savedTask ? JSON.parse(savedTask) : [];
  });

  // edit states
  const [editId, seteditId] = useState(null);
  const [editHead, setEditHead] = useState("");
  const [editDes, setEditDes] = useState("");

  useEffect(() => {
    localStorage.setItem("task", JSON.stringify(task));
  }, [task]);

  function handleDelete(id) {
    console.log(id);
    setTask((prevTask) => prevTask.filter((item) => item.id !== id));
    // setTask(task);
  }

  function submitHandler(e) {
    e.preventDefault();
    const now = new Date();
    const newTask = [...task];

    if (editId) {
      setTask((prev) =>
        prev.map((item) => (item.id == editId ? { ...item, head, des } : item))
      );
      seteditId(null);
    } else {
      newTask.push({
        id: Date.now() + Math.random(),
        head,
        des,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
      });

      setTask(newTask);
    }
    setHead("");
    setDes("");
  }

  return (
    <div className=" bg-emerald-950 w-full overflow-hidden flex flex-col items-center p-6 pt-2 ">
      <div className="inputNotes flex border-l-b border-r-t justify-center h-fit bg-emerald-700 inset-shadow-sm inset-shadow-emerald-100 w-90 lg:w-141 p-10 rounded-t-2xl rounded-b-4xl mb-6 ">
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex text-white items-center flex-col gap-3"
        >
          <h2 className="font-extrabold uppercase text-3xl lg:text-5xl text-shadow-lg">
            Write Your Notes
          </h2>

          <input
            onChange={(e) => {
              setHead(e.target.value);
            }}
            value={head}
            className="rounded w-full lg:w-90 border-2 outline-0"
            type="text"
            name=""
            required
            placeholder="Write Your Note Heading."
          />
          <textarea
            value={des}
            onChange={function (e) {
              setDes(e.target.value);
            }}
            required
            className="border-2 w-full lg:w-90 rounded outline-0 min-h-30 max-h-30"
            placeholder="Write what you Want"
          ></textarea>
          <button
            className="bg-emerald-600 inset-shadow-emerald-100 inset-shadow-sm shadow-2xs shadow-emerald-900 font-bold uppercase active:scale-95 px-4 py-2 rounded-xl"
            type="submit"
          >
            {editId ? "Edit Note" : "ADD Note"}
          </button>
        </form>
      </div>

      {/* Containers for Notes */}
      <div className="hide-scrollbar p-10 w-full h-screen bg-emerald-700 inset-shadow-sm inset-shadow-emerald-100 rounded-4xl flex flex-col ">
        {/* button only visible when task length is 1 or more */}
        <button
          className={`bg-emerald-600 inset-shadow-emerald-100 inset-shadow-sm shadow-2xs shadow-emerald-900 font-bold uppercase active:scale-95 whitespace-nowrap w-fit text-emerald-100 px-4 py-2 rounded-xl self-end sticky ${task.length>0 ? "block" : "hidden"} `}
          onClick={()=>{setTask([]) ;//clear state
            localStorage.removeItem('tasks'); //clear storage</div></div>
          }
          }
        >
          Delete All Notes
        </button>
        {/* Tasks Containers */}
        <div className="flex justify-center w-full h-screen lg:justify-start flex-wrap gap-6 overflow-auto">
          {task
            .slice()
            .reverse()
            .map((elem, idx) => {
              return (
                <div
                  key={elem.id}
                  className="box flex flex-col justify-between bg-emerald-800 w-80 h-60 rounded-2xl p-5"
                >
                  <div className="taskData overflow-hidden">
                    <h2 className="font-bold text-2xl  text-emerald-100">
                      {elem.head}
                    </h2>
                    <p className=" text-emerald-100 text-justify ">
                      {elem.des}
                    </p>
                  </div>
                  <div className="text-emerald-200 flex justify-end">
                    <p>{elem.time}</p>
                  </div>

                  <div className="flex gap-1.5 self-center rounded-xl justify-around w-40">
                    {/* Edit button */}
                    <button
                      className="group bg-emerald-700 rounded-xl justify-center font-bold flex gap-1 px-3 py-2 text-emerald-100 w-12 hover:w-28 transition-all duration-300"
                      onClick={() => {
                        console.log(elem.id);
                        seteditId(elem.id);
                        setEditHead(elem.head);
                        setEditDes(elem.des);
                      }}
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                      <span className="hidden opacity-0 group-hover:opacity-100 group-hover:block">
                        edit
                      </span>
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => {
                        // console.log(elem);
                        handleDelete(elem.id);
                      }}
                      className="group bg-emerald-700 rounded-xl justify-center font-bold flex gap-1 px-3 py-2 text-emerald-100 w-12 hover:w-28 transition-all duration-300 "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        height="24px"
                        viewBox="0 -960 960 960"
                        width="24px"
                        fill="#d1fae5"
                      >
                        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                      </svg>
                      <span className="hidden opacity-0 group-hover:opacity-100 group-hover:block">
                        Delete
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* footer Section*/}
      <div className="w-full border-r-t border-l-b h-20 text-xs lg:text-lg bg-emerald-700 flex justify-center items-center rounded-4xl m-6 inset-shadow-sm inset-shadow-emerald-100">
        <p className="text-emerald-100">
          CopyRight &copy;2025 <b>Denovate</b>. All Rights reserved.
        </p>
      </div>
    </div>
  );
};

export default App;
