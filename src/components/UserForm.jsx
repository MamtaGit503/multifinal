import React from "react";

const UserForm = ({
  formData,
  errors,
  handleChange,
  handleSubmit,
  editIndex,
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.name}</p>
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.email}</p>
      </div>

      <div>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <p style={{ color: "red" }}>{errors.gender}</p>
      </div>

      <button type="submit">
        {editIndex !== null ? "Update User" : "Add User"}
      </button>
    </form>
  );
};

export default UserForm;