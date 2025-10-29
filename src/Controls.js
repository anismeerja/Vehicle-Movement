import React from 'react';

// Utility function: distance (km)
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  return Math.sqrt(dLat * dLat + dLon * dLon) * 111.32;
}

// Speed function (km/h)
function calculateSpeedKmH(currentIndex, routeData) {
  if (currentIndex === 0 || routeData.length <= 1) return '0.00';
  const curr = routeData[currentIndex];
  const prev = routeData[currentIndex - 1];
  if (!prev || !curr) return '0.00';

  const distanceKm = calculateDistanceKm(
    prev.lat, prev.lng,
    curr.lat, curr.lng
  );
  const dtMs = new Date(curr.timestamp) - new Date(prev.timestamp);
  const dtH = dtMs / (1000 * 60 * 60);
  return dtH <= 0 ? 'N/A' : (distanceKm / dtH).toFixed(2);
}

function Controls({ currentPosition, currentIndex, routeData, isPlaying, setIsPlaying, setCurrentIndex }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 20,
        right: 20,
        background: 'white',
        padding: 24,
        borderRadius: 14,
        minWidth: 210,
        boxShadow: '0 2px 24px rgba(0,0,0,0.13)',
        zIndex: 999,
      }}>
      <h3 style={{ marginBottom: 10, fontSize: '1.15rem', fontWeight: 'bold' }}>Vehicle Status</h3>
      <div style={{ marginBottom: 8 }}>
        <span>Coordinate: </span>
        <b style={{ color: '#1387fe' }}>
          {currentPosition?.lat?.toFixed(5)}, {currentPosition?.lng?.toFixed(5)}
        </b>
      </div>
      <div style={{ marginBottom: 8 }}>
        Timestamp: {currentPosition?.timestamp ? new Date(currentPosition.timestamp).toLocaleTimeString() : 'N/A'}
      </div>
      <div style={{ marginBottom: 16 }}>
        Speed: {calculateSpeedKmH(currentIndex, routeData)} km/h
      </div>
      <div>
        <button
          onClick={() => setIsPlaying((play) => !play)}
          style={{
            marginRight: 12,
            padding: '6px 16px',
            fontWeight: 'bold',
            borderRadius: 4,
            border: 'none',
            background: isPlaying ? '#ef4444' : '#22c55e',
            color: 'white',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setCurrentIndex(0);
          }}
          style={{
            padding: '6px 16px',
            fontWeight: 'bold',
            borderRadius: 4,
            border: 'none',
            background: '#ededed',
            color: 'black',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Controls;
