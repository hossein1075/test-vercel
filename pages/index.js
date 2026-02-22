import { useState, useEffect } from "react";

export default function Home() {
  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editingId, setEditingId] = useState(null);

  // گرفتن لیست
  const fetchServices = async () => {
    const res = await fetch("/api/shop");
    const data = await res.json();
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // افزودن یا ویرایش
  const submitHandler = async (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE
      await fetch(`/api/shop/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, desc }),
      });
      setEditingId(null);
    } else {
      // CREATE
      await fetch("/api/shop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, desc }),
      });
    }

    setTitle("");
    setDesc("");
    fetchServices();
  };

  // حذف
  const deleteHandler = async (id) => {
    await fetch(`/api/shop/${id}`, {
      method: "DELETE",
    });
    fetchServices();
  };

  // فعال کردن ویرایش
  const editHandler = (service) => {
    setEditingId(service.id);
    setTitle(service.title);
    setDesc(service.desc);
  };

  return (
    <>
      <h1>Shop CRUD Test 🚀</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <br />
        <button type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      <ul>
        {services.map((service) => (
          <li key={service.id}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>

            <button onClick={() => editHandler(service)}>
              Edit
            </button>

            <button onClick={() => deleteHandler(service.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}