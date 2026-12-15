window.initGoogleMap = function() {
    const mapElement = document.getElementById('google-map');
    if (!mapElement) return;

    // Custom dark mode theme styled exactly like reference image
    const darkMapStyle = [
        { "elementType": "geometry", "stylers": [{ "color": "#060919" }] },
        { "elementType": "labels.text.stroke", "stylers": [{ "visibility": "off" }] },
        { "elementType": "labels.text.fill", "stylers": [{ "color": "#60a5fa" }] },
        { "featureType": "administrative.country", "elementType": "geometry.stroke", "stylers": [{ "color": "#1e293b" }] },
        { "featureType": "administrative.country", "elementType": "labels.text.fill", "stylers": [{ "color": "#ffffff" }, { "font-weight": "bold" }] },
        { "featureType": "poi", "stylers": [{ "visibility": "off" }] },
        { "featureType": "road", "stylers": [{ "visibility": "off" }] },
        { "featureType": "transit", "stylers": [{ "visibility": "off" }] },
        { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#020308" }] },
        { "featureType": "water", "elementType": "labels.text.fill", "stylers": [{ "color": "#334155" }] }
    ];

    const mapOptions = {
        center: { lat: 25, lng: 10 },
        zoom: 2,
        disableDefaultUI: true,
        styles: darkMapStyle,
        backgroundColor: '#050814',
        gestureHandling: 'cooperative'
    };

    const map = new google.maps.Map(mapElement, mapOptions);

    const locations = [
        { name: "Kochi, India HQ 🇮🇳", label: "India HQ", lat: 9.9312, lng: 76.2673, isHq: true },
        { name: "USA 🇺🇸", label: "USA", lat: 40.7128, lng: -74.0060 },
        { name: "Canada 🇨🇦", label: "Canada", lat: 43.6532, lng: -79.3832 },
        { name: "United Kingdom 🇬🇧", label: "UK", lat: 51.5074, lng: -0.1278 },
        { name: "Germany 🇩🇪", label: "Germany", lat: 50.1109, lng: 8.6821 },
        { name: "Dubai 🇦🇪", label: "Dubai", lat: 25.2048, lng: 55.2708 },
        { name: "Singapore 🇸🇬", label: "Singapore", lat: 1.3521, lng: 103.8198 },
        { name: "Australia 🇦🇺", label: "Australia", lat: -33.8688, lng: 151.2093 }
    ];

    const hqLatLng = new google.maps.LatLng(locations[0].lat, locations[0].lng);

    locations.forEach(loc => {
        const latLng = new google.maps.LatLng(loc.lat, loc.lng);

        const marker = new google.maps.Marker({
            position: latLng,
            map: map,
            title: loc.name,
            label: {
                text: loc.label,
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: '800'
            },
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: loc.isHq ? 8 : 6,
                fillColor: loc.isHq ? '#10b981' : '#3b82f6',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 1.5,
                labelOrigin: new google.maps.Point(0, -14)
            }
        });

        const infowindow = new google.maps.InfoWindow({
            content: `<div style="color:#0f172a; font-family:'Inter',sans-serif; font-size:12px; font-weight:800; padding:4px;">${loc.name}</div>`
        });

        marker.addListener('mouseover', () => {
            infowindow.open(map, marker);
        });

        marker.addListener('mouseout', () => {
            infowindow.close();
        });

        // Geodesic connections from India HQ
        if (!loc.isHq) {
            new google.maps.Polyline({
                path: [hqLatLng, latLng],
                geodesic: true,
                strokeColor: '#60a5fa',
                strokeOpacity: 0.6,
                strokeWeight: 2,
                map: map
            });
        }
    });
};
