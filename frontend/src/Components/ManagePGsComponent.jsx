import React, { useState } from "react";
import { FaEdit } from "react-icons/fa";
import "../Styles/managePg.css";

export default function ManagePGsComponent() {

 const [pgList, setPgList] = useState([
  {
    id: 1,
    name: "Cozy Stay PG",
    location: "Downtown",
    rent: 500,
    sharing: "2 Sharing",
    rooms: 10,
    contact: "1234567890",
    gym: "Yes",
    laundry: "No",
  },
  {
    id: 2,
    name: "Happy Home PG",
    location: "City Center",
    rent: 600,
    sharing: "3 Sharing",
    rooms: 8,
    contact: "9876543210",
    gym: "No",
    laundry: "Yes",
  },
  {
    id: 3,
    name: "Sunrise PG",
    location: "North Avenue",
    rent: 450,
    sharing: "2 Sharing",
    rooms: 12,
    contact: "9123456780",
    gym: "Yes",
    laundry: "Yes",
  },
  {
    id: 4,
    name: "Green View PG",
    location: "Lake Side",
    rent: 700,
    sharing: "Single",
    rooms: 6,
    contact: "9988776655",
    gym: "No",
    laundry: "Yes",
  },
  {
    id: 5,
    name: "Urban Nest PG",
    location: "Metro Street",
    rent: 550,
    sharing: "3 Sharing",
    rooms: 15,
    contact: "8899001122",
    gym: "Yes",
    laundry: "No",
  },
  {
    id: 6,
    name: "Royal Comfort PG",
    location: "West End",
    rent: 800,
    sharing: "Single",
    rooms: 5,
    contact: "7788990011",
    gym: "Yes",
    laundry: "Yes",
  },
  {
    id: 7,
    name: "Budget Stay PG",
    location: "Old Town",
    rent: 350,
    sharing: "4 Sharing",
    rooms: 20,
    contact: "6677889900",
    gym: "No",
    laundry: "No",
  },
  {
    id: 8,
    name: "Elite Residency PG",
    location: "Tech Park",
    rent: 900,
    sharing: "Single",
    rooms: 4,
    contact: "5566778899",
    gym: "Yes",
    laundry: "Yes",
  },
  {
    id: 9,
    name: "Comfort Zone PG",
    location: "Central Plaza",
    rent: 650,
    sharing: "2 Sharing",
    rooms: 9,
    contact: "4455667788",
    gym: "No",
    laundry: "Yes",
  },
  {
    id: 10,
    name: "Silver Stay PG",
    location: "East Market",
    rent: 480,
    sharing: "3 Sharing",
    rooms: 11,
    contact: "3344556677",
    gym: "Yes",
    laundry: "No",
  }
]);

  const [editingPg, setEditingPg] = useState(null);

  const handleEditClick = (pg) => {
    setEditingPg(pg);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditingPg({ ...editingPg, [name]: value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedList = pgList.map((pg) =>
      pg.id === editingPg.id ? editingPg : pg
    );

    setPgList(updatedList);
    setEditingPg(null);
  };

  return (
    <div className="manage-pgs-container">

    
      {pgList.map((pg) => (
        <div className="pg-card" key={pg.id}>
          
          <FaEdit
            className="edit-icon"
            onClick={() => handleEditClick(pg)}
          />

          <ul>
            <li><strong>Name:</strong> {pg.name}</li>
            <li><strong>Location:</strong> {pg.location}</li>
            <li><strong>Rent:</strong> ₹{pg.rent}</li>
            <li><strong>Sharing:</strong> {pg.sharing}</li>
            <li><strong>Rooms:</strong> {pg.rooms}</li>
            <li><strong>Contact:</strong> {pg.contact}</li>
            <li><strong>Gym:</strong> {pg.gym}</li>
            <li><strong>Laundry:</strong> {pg.laundry}</li>
          </ul>
        </div>
      ))}

      {editingPg && (
        <div className="modal">
          <div className="modal-content">
            <h3>Edit PG</h3>
            <form onSubmit={handleUpdate} className="edit-pg-form">
              
              <input
                type="text"
                name="name"
                value={editingPg.name}
                onChange={handleChange}
                placeholder="PG Name"
              />

              <input
                type="text"
                name="location"
                value={editingPg.location}
                onChange={handleChange}
                placeholder="Location"
              />

              <input
                type="number"
                name="rent"
                value={editingPg.rent}
                onChange={handleChange}
                placeholder="Rent"
              />

                <input
                type="text"
                name="sharing"
                value={editingPg.sharing}
                onChange={handleChange}
                placeholder="Room Share"
              />

                <input
                type="number"
                name="rooms"
                value={editingPg.rooms}
                onChange={handleChange}
                placeholder="Rooms"
              />

                <input
                type="number"
                name="contact-number"
                value={editingPg.contact}
                onChange={handleChange}
                placeholder="Contact Number"
              />

              <div className="edit-buttons">
                 <button type="button" onClick={() => setEditingPg(null)}>
                Cancel
              </button>
              <button type="submit">Save</button>

              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}