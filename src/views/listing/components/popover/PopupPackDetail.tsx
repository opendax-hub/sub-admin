import { Divider, Tag } from 'antd';

interface PopupPackDetailProps {
  coinTypes: string[];
  markets: string[];
}

const tagColors = [
  'magenta',
  'red',
  'volcano',
  'orange',
  'gold',
  'lime',
  'green',
  'cyan',
  'blue',
  'geekblue',
  'purple',
];

export const PopupPackDetail = (props: PopupPackDetailProps) => {
  return (
    <div>
      <div>
        <Divider orientation='left'>Coins:</Divider>
        <div className='mt-2 row-cols-2'>
          {props?.coinTypes?.map((cointType, index) => (
            <Tag className='mb-2' color={tagColors[index % tagColors.length]} key={cointType}>
              {cointType}
            </Tag>
          ))}
        </div>
      </div>
      <div className='mt-3'>
        <Divider orientation='left'>Markets:</Divider>
        <div className='mt-2 row-cols-6'>
          {props?.markets?.map((market, index) => (
            <Tag className='mb-2' color={tagColors[index % tagColors.length]} key={market}>
              {market}
            </Tag>
          ))}
        </div>
      </div>
    </div>
  );
};
