function obtenerUbicacion(callback) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        let lat = pos.coords.latitude;
        let lng = pos.coords.longitude;
        let link = `https://maps.google.com/?q=${lat},${lng}`;
        callback(link);
      },
      (error) => {
        callback(null);
      }
    );
  } else {
    callback(null);
  }
}
