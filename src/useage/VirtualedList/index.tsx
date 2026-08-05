import VirtualizedList from '../../components/VirtualizedList';
import './index.css';

const VirtualizedListDemo = () => {
  //list
  const data = Array.from({ length: 1000 }, (_, index) => index);

  return (
    <div>
      <VirtualizedList
        rowHeight={20}
        data={data}
        viewPortHeight={400}
        renderRow={(row) => {
          return <div className="row">{row}</div>;
        }}
      />
    </div>
  );
};

export default VirtualizedListDemo;
