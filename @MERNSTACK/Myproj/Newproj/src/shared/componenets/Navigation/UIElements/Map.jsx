import './Map.css';

const Map = (props) => {
  const { center, zoom = 16 } = props;
  const lat = center?.lat ?? 40.7484405;
  const lng = center?.lng ?? -73.9878584;

  const delta = 0.005 * Math.pow(2, 16 - zoom);
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className={`map ${props.className || ''}`} style={props.style}>
      <iframe
        title="Place Location Map"
        src={src}
        style={{ border: 0, width: '100%', height: '100%' }}
        loading="lazy"
      />
    </div>
  );
};

export default Map;
