console.log("KYLR map loaded");

// Create map
const map = L.map("map").setView([20, 0], 2);

// Add tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

// Load world GeoJSON
fetch("https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json")
  .then(res => res.json())
  .then(world => {

    L.geoJSON(world, {
      style: feature => {
        const name = feature.properties.name;

        if (countryData[name]) {
          return {
            fillColor: countryData[name].priority ? "#f4a3c4" : "#b7d7e8",
            fillOpacity: 0.8,
            color: "#333",
            weight: 1
          };
        }

        return {
          fillColor: "#eeeeee",
          fillOpacity: 0.3,
          color: "#ccc",
          weight: 0.5
        };
      },

      onEachFeature: (feature, layer) => {
        const name = feature.properties.name;

        if (countryData[name]) {
          layer.on("click", e => {
            const info = countryData[name];

            let popup = `<b>${name}</b><br/>`;

            if (info.priority) {
              popup += `<b>${info.priorityRank}</b><br/>`;
            }

            popup += `Final Score: ${info.finalScore}/100`;

            L.popup()
              .setLatLng(e.latlng)
              .setContent(popup)
              .openOn(map);
          });
        }
      }
    }).addTo(map);
  })
  .catch(err => console.error("GeoJSON load error", err));
