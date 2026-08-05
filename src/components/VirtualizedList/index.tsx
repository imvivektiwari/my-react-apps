import { useCallback, useRef, useState } from 'react';
import './index.css';

interface VirtualizedListProps {
  rowHeight: number;
  data: any[];
  viewPortHeight?: number;
  renderRow: (item: any) => React.ReactNode;
  bufferSize?: number;
}

const VirtualizedList = ({
  rowHeight = 20,
  viewPortHeight = 400,
  data = [],
  renderRow,
  bufferSize = 10,
}: VirtualizedListProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  let timeoutId: number | undefined;

  const onScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    clearTimeout(timeoutId);
    const scrollPosition = event.currentTarget.scrollTop;
    // //console.log('scrolling');

    // requestIdleCallback(() => {
    //   console.log('scrolling');
    //   setScrollTop(scrollPosition);
    // });

    timeoutId = setTimeout(() => {
      console.log('scrolling');
      setScrollTop(scrollPosition);
      timeoutId = undefined;
    }, 60); //delay 60ms to avoid too many updates during scrolling
  }, []);

  const START_INDEX = Math.max(0, Math.floor(scrollTop / rowHeight));

  const END_INDEX = Math.min(
    data.length,
    Math.floor((scrollTop + viewPortHeight) / rowHeight) + bufferSize,
  );

  const dataSlice = data.slice(START_INDEX, END_INDEX);

  return (
    <div
      className="virtualized-list"
      onScroll={onScroll}
      style={{
        height: `${viewPortHeight}px`,
      }}
    >
      {/* Spacer: Placeholder for the portion of the list that is above the visible area */}
      <div
        style={{
          height: START_INDEX * rowHeight,
        }}
      />

      <div>
        {dataSlice.map((item) => (
          <div
            key={item}
            className="list-item"
            style={{
              height: `${rowHeight}px`,
            }}
          >
            {renderRow(item)}
          </div>
        ))}
      </div>

      {/* Spacer: Placeholder for the portion of the list that is below the visible area */}
      <div
        style={{
          height: (data.length - END_INDEX) * rowHeight,
        }}
      />
    </div>
  );
};

export default VirtualizedList;
