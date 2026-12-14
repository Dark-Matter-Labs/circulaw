import { notFound } from 'next/navigation';

import Header from '@/components/headers';
import NewButton from '@/components/shared/new-button';

// Hidden in production until launch: next.config.js redirects this path away
// unless VOLKSHUISVESTING_LIVE=true. Reports cite this URL, so keep it stable.
export const metadata = {
  title: 'Maatregelenlijst volkshuisvesting - CircuLaw',
  description: '[Placeholder] Download de maatregelenlijst voor het volkshuisvestingsprogramma.',
  alternates: { canonical: '/bouw/woningen/volkshuisvesting/maatregelenlijst' },
};

// The final sheet goes in /public under this name before launch.
const SHEET = '/maatregelenlijst-volkshuisvesting.xlsx';

export async function generateStaticParams() {
  return [{ productChain: 'bouw', thema: 'woningen' }];
}

export const dynamicParams = false;

export default async function MaatregelenlijstPage(props) {
  const { productChain, thema } = await props.params;
  if (productChain !== 'bouw' || thema !== 'woningen') notFound();

  return (
    <>
      <Header
        title='Maatregelenlijst volkshuisvesting'
        bgColor='bg-green-500'
        imageURL='/big-decoration.png'
      />
      <div className='global-margin p-base my-10 flex max-w-[700px] flex-col gap-y-4 md:my-20'>
        <h2 className='heading-xl-semibold sm:heading-2xl-semibold'>
          [Placeholder] Over de maatregelenlijst
        </h2>
        <p>
          [Placeholder] Wat de lijst bevat, voor wie hij bedoeld is en dat hij hoort bij de
          handreikingen voor Noord-Holland, Friesland en CircuLaw.
        </p>
        <p>
          [Placeholder] Hoe je de lijst gebruikt: maatregelen zijn keuzeopties en suggesties per
          thema.
        </p>
        <div className='mt-6'>
          <NewButton variant='primaryDark' icon='download' href={SHEET} newTab={true}>
            Download maatregelenlijst (Excel)
          </NewButton>
        </div>
      </div>
    </>
  );
}
