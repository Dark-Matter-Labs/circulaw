import { notFound } from 'next/navigation';

import Header from '@/components/headers';
import NewButton from '@/components/shared/new-button';

// Hidden in production until launch: next.config.js redirects this path away
// unless VOLKSHUISVESTING_LIVE=true.
export const metadata = {
  title: 'Volkshuisvesting - CircuLaw',
  description: '[Placeholder] Circulaire maatregelen voor het volkshuisvestingsprogramma.',
  alternates: { canonical: '/bouw/woningen/volkshuisvesting' },
};

export async function generateStaticParams() {
  return [{ productChain: 'bouw', thema: 'woningen' }];
}

export const dynamicParams = false;

export default async function VolkshuisvestingPage(props) {
  const { productChain, thema } = await props.params;
  if (productChain !== 'bouw' || thema !== 'woningen') notFound();

  return (
    <>
      <Header title='Volkshuisvesting' bgColor='bg-green-500' imageURL='/big-decoration.png' />
      <div className='global-margin p-base my-10 flex max-w-[700px] flex-col gap-y-4 md:my-20'>
        <h2 className='heading-xl-semibold sm:heading-2xl-semibold'>
          [Placeholder] Circulariteit in het volkshuisvestingsprogramma
        </h2>
        <p>
          [Placeholder] Introductie: wat het volkshuisvestingsprogramma (VHP) is, waarom
          circulariteit erin thuishoort en hoe gemeenten deze pagina kunnen gebruiken.
        </p>
        <p>
          [Placeholder] Uitleg over de maatregelenlijst: keuzeopties en suggesties per thema, niet
          een lijst die volledig moet worden uitgevoerd.
        </p>
        <div className='mt-6'>
          <NewButton
            variant='primaryDark'
            icon='arrowRight'
            href='/bouw/woningen/volkshuisvesting/maatregelenlijst'
          >
            Naar de maatregelenlijst
          </NewButton>
        </div>
      </div>
    </>
  );
}
