export default function Card(props: any) {
  return (
    <div style={{ border: '1px solid gray' }}>
      <img
        src={
          'https://cms.purwadhika.com/uploads/jc_landing_cards_data_88289ce8f8.jpg'
        }
        style={{ width: '100%', height: '100px' }}
      />
      <div id='content'>
        <h2>{props?.title}</h2>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <label>On Campus</label>
          <label>Online</label>
          <label>On Campus Online</label>
        </div>
        <p>
          {props?.desc}
        </p>
        <button>Hubungi Kami</button>
      </div>
    </div>
  );
}
