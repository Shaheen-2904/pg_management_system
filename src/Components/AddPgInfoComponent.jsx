import React from "react";
import "../Styles/addPgInfo.css";

export default function AddPgInfoComponent() {
  return (
    <div>
      <h2>Add your PG Information</h2>
      <form className="pg-info-form">
        <div>
          <label htmlFor="pgName">PG Name :</label>
          <input type="text" id="pgName" name="pgName" required />
        </div>
        <div>
          <label htmlFor="location">Location :</label>
          <input type="text" id="location" name="location" required />
        </div>
        <div>
          <label htmlFor="rent">Rent :</label>
          <input type="number" id="rent" name="rent" required />
        </div>
        <div>
          <label htmlFor="room-share">Type of Sharing :</label>
          <input
            type="number"
            id="room-share"
            name="room-share"
            required
          />{" "}
        </div>
        <div>
          <label htmlFor="rooms">Total Rooms : </label>
          <input type="number" id="rooms" name="rooms" required />{" "}
        </div>
        <div>
          <label htmlFor="contact-number">Contact Number : </label>
          <input
            type="number"
            id="contact-number"
            name="contact-number"
            required
          />
        </div>
        <div>
  <label htmlFor="gymFacility">Gym Facility :</label>
  <select id="gymFacility" name="gymFacility" required>
    <option value="">Select</option>
    <option value="Yes">Yes</option>
    <option value="No">No</option>
  </select>
</div>
        <div>
  <label htmlFor="laundryFacility">Laundry Facility :</label>
  <select id="laundryFacility" name="laundryFacility" required>
    <option value="">Select</option>
    <option value="Yes">Yes</option>
    <option value="No">No</option>
  </select>
</div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
