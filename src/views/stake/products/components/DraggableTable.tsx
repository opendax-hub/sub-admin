import { Table, TableProps } from 'antd';
import { ReactNode, useState, useRef } from 'react';

interface DragResult {
  source: { index: number };
  destination: { index: number };
}

interface DraggableTableProps extends Omit<TableProps<any>, 'dataSource' | 'columns'> {
  dataSource: any[];
  columns: any[];
  onDragEnd: (result: DragResult) => void;
  children?: ReactNode;
}

const DraggableTable = ({ 
  dataSource, 
  columns, 
  onDragEnd, 
  ...tableProps 
}: DraggableTableProps) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const dragRef = useRef<HTMLTableRowElement>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', '');
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      onDragEnd({
        source: { index: draggedIndex },
        destination: { index: dropIndex }
      });
    }
    
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <Table
      {...tableProps}
      dataSource={dataSource}
      columns={[
        {
          title: '',
          key: 'drag',
          width: 50,
          render: () => null,
        },
        ...columns,
      ]}
      pagination={false}
      showHeader={true}
      components={{
        body: {
          row: (props: any) => {
            const { children, ...restProps } = props;
            const index = dataSource.findIndex(item => item.id === props['data-row-key']);
            
            return (
              <tr
                ref={dragRef}
                {...restProps}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                className={`
                  ${draggedIndex === index ? 'opacity-50' : ''}
                  ${dragOverIndex === index ? 'bg-blue-50 border-t-2 border-blue-500' : ''}
                  hover:bg-gray-50 cursor-move
                `}
              >
                {children}
              </tr>
            );
          },
        },
      }}
    />
  );
};

export default DraggableTable;
