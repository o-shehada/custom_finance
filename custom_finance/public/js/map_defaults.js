// Make sure we have a dictionary to add our custom settings
const map_settings = frappe.provide("frappe.utils.map_defaults");

// Center and zoomlevel can be copied from the URL of
// the map view at openstreetmap.org.

// Set default map center to Libya (Tripoli)
map_settings.center = [32.885353, 13.180161];
// new zoomlevel: see the whole country, not just a single city
map_settings.zoom = 6;

// Use a different map: satellite instead of streets
// Examples can be found at https://leaflet-extras.github.io/leaflet-providers/preview/

// Use OpenStreetMap tiles instead of satellite (character-based map)
map_settings.tiles = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";  // Standard OpenStreetMap tiles
map_settings.attribution = "&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors";
