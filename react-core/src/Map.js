import axios from "axios";
import { useState } from "react";
/* --- React Leaflet Imports --- */
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
export default function Address() {
  const [address, setAddress] = useState(null);
  const [data, setData] = useState("");
  const [serverError, setServerError] = useState("");
  /* --- Fix missing default marker icon --- */
  const DefaultIcon = L.icon({
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });
  L.Marker.prototype.options.icon = DefaultIcon;
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .get(
        `https://geocode.maps.co/search?q=${data}&api_key=690335e153af0759143612ebda68eb7`
      )
      .then((response) => {
        setAddress(response.data);
        setServerError("");
      })
      .catch((err) => {
        setServerError(err.message);
        setAddress("");
      });
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="enter address"
          onChange={(e) => setData(e.target.value)}
        />
        <input type="submit" />
      </form>
      {serverError && <p style={{ color: "red" }}> {serverError} </p>}
      {address && (
        <div>
          {address.map((value) => (
            <p key={value.place_id}>
              <p>{value.display_name}</p> <br />
              Lat: {value.lat} <br />
              Lon: {value.lon}
            </p>
          ))}
        </div>
      )}

      {address && address.length > 0 && (
        <MapContainer
          center={[address[0].lat, address[0].lon]}
          zoom={13}
          style={{ height: "400px", width: "100%", marginTop: "20px" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {address.map((value) => (
            <Marker key={value.place_id} position={[value.lat, value.lon]}>
              <Popup>{value.display_name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
}
