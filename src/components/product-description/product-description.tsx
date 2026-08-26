import { products } from '../../mock/products';

export const ProductDescription = () => {
  const { name, description, brand, discount, price } = products[0];

  return (
    <div className='px-4'>
      <p className='text-Dark-grayish-blue font-bold mb-4 uppercase'>{brand}</p>

      <h1 className='font-bold text-[28px] leading-8 mb-4'>{name}</h1>

      <p className='text-Dark-grayish-blue mb-8'>{description}</p>

      <div className='mb-8 flex items-center justify-between'>
        {discount && (
          <div className='flex gap-4 items-center'>
            <p className='font-bold text-[28px]'>${(price * discount).toFixed(2)}</p>
            <p className='bg-Black text-Light-grayish-blue px-2 rounded-md font-bold'>{discount * 100}%</p>
          </div>
        )}
        <p className='font-bold text-Dark-grayish-blue line-through'>${price.toFixed(2)}</p>
      </div>
    </div>
  );
};
